<template>
  <div class="space-y-3">
    <!-- Map Toolbar -->
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="底图切换">
        <button
          v-for="mode in baseModes"
          :key="mode.id"
          type="button"
          class="px-2.5 py-1 rounded-full border transition-colors cursor-pointer min-h-[30px]"
          :style="
            activeTileMode === mode.id
              ? {
                  background: 'var(--btn-solid-bg)',
                  color: 'var(--btn-solid-text)',
                  borderColor: 'transparent',
                  fontWeight: 500
                }
              : {
                  background: 'var(--btn-glass-bg)',
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border)'
                }
          "
          @click="setTileMode(mode.id)"
        >
          {{ mode.label }}
        </button>
        <span
          v-if="fallbackNotice"
          class="px-2 py-0.5 rounded-full border text-[11px]"
          style="border-color: var(--border-strong); color: var(--text-muted); background: var(--btn-glass-bg);"
        >
          {{ fallbackNotice }}
        </span>
      </div>

      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="图层开关">
        <button
          v-for="t in layerToggles"
          :key="t.key"
          type="button"
          class="px-2.5 py-1 rounded-full border transition-colors cursor-pointer min-h-[30px]"
          :style="
            layers[t.key]
              ? {
                  background: 'var(--btn-glass-hover)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-strong)'
                }
              : {
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  borderColor: 'var(--border)'
                }
          "
          @click="toggleLayer(t.key)"
        >
          {{ t.label }}
        </button>
        <button
          type="button"
          class="px-2.5 py-1 rounded-full border transition-colors cursor-pointer min-h-[30px]"
          style="background: var(--btn-glass-bg); color: var(--text-primary); border-color: var(--border-strong);"
          @click="fitAllRoutes"
        >
          查看全程
        </button>
      </div>
    </div>

    <!-- Map Container -->
    <div
      class="hainan-map-container relative z-0 isolate rounded-2xl overflow-hidden border"
      :class="{ 'hainan-map-dark-tiles': isDark && activeTileMode !== 'offline' }"
      :style="{ borderColor: 'var(--border-strong)', background: isDark ? '#071324' : '#dbeafe' }"
    >
      <div
        ref="mapEl"
        class="w-full h-[360px] sm:h-[460px] lg:h-[520px]"
      ></div>
      <div
        class="absolute bottom-2 left-2 z-[400] px-2.5 py-1 rounded-full text-[11px] pointer-events-none"
        :style="{
          background: isDark ? 'rgba(9,13,24,0.78)' : 'rgba(255,255,255,0.86)',
          color: 'var(--text-muted)',
          border: '1px solid var(--border)'
        }"
      >
        {{ activeTileMode === 'amap' ? '高德中文底图（GCJ-02 已对齐）' : activeTileMode === 'esri' ? 'Esri 全球路网（WGS-84 原生）' : '离线矢量海岸线底图' }} · 道路几何非实测 GPS
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { inject, onMounted, onUnmounted, reactive, ref, watch, type Ref } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { HAINAN_COASTLINE_COORDS, HAINAN_CITY_LABELS } from '../../data/hainanCoastline'
import { getLegCoords } from '../../data/hainanRoadGeometry'
import {
  DAY_COLORS,
  OFFICIAL_START,
  OFFICIAL_STATIONS,
  type RouteDay
} from '../../data/hainanRoutes'
import { HAINAN_STAYS } from '../../data/hainanStays'
import { SUPPLY_POINTS } from '../../data/hainanRentalsAndSupplies'
import { HAINAN_PHOTO_SPOTS } from '../../data/hainanPhotoSpots'
import { buildAmapMarkerUrl, wgs84LatLngToGcj02 } from '../../utils/coordTransform'

type TileMode = 'amap' | 'esri' | 'offline'

const props = defineProps<{
  days: RouteDay[]
  selectedDayNumber: number | null
  routeId: string
}>()

const emit = defineEmits<{
  (e: 'select-day', dayNumber: number): void
}>()

const themeContext = inject<{ isDark: Ref<boolean> }>('theme')
const isDark = themeContext?.isDark ?? ref(true)

const mapEl = ref<HTMLElement | null>(null)
const activeTileMode = ref<TileMode>('esri')
const fallbackNotice = ref('')
const onlineTilesReady = ref(false)
let tileErrorCount = 0

const baseModes: { id: TileMode; label: string }[] = [
  { id: 'esri', label: 'Esri 路网' },
  { id: 'amap', label: '高德中文底图' },
  { id: 'offline', label: '离线矢量' }
]

const layers = reactive({
  stays: true,
  stations: true,
  supplies: false,
  photos: false
})

const layerToggles: { key: keyof typeof layers; label: string }[] = [
  { key: 'stays', label: '住宿地' },
  { key: 'stations', label: '官方驿站' },
  { key: 'supplies', label: '补给点' },
  { key: 'photos', label: '打卡点' }
]

let map: L.Map | null = null
let currentTileLayer: L.TileLayer | null = null
let vectorBaseGroup: L.LayerGroup | null = null
let routeLinesGroup: L.LayerGroup | null = null
let startMarkerGroup: L.LayerGroup | null = null
let stayMarkersGroup: L.LayerGroup | null = null
let stationMarkersGroup: L.LayerGroup | null = null
let supplyMarkersGroup: L.LayerGroup | null = null
let photoMarkersGroup: L.LayerGroup | null = null
let focusMarkerGroup: L.LayerGroup | null = null

const dayPolylineMap = new Map<number, L.Polyline[]>()

const toMapCoord = (lat: number, lng: number): [number, number] => {
  if (activeTileMode.value === 'amap') {
    return wgs84LatLngToGcj02([lat, lng])
  }
  return [lat, lng]
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const buildVectorBase = () => {
  if (!map || !vectorBaseGroup) return
  vectorBaseGroup.clearLayers()

  // Only paint opaque Hainan Island polygon when offline or while online tiles haven't loaded yet
  if (activeTileMode.value !== 'offline' && onlineTilesReady.value) {
    return
  }

  const coastPts = HAINAN_COASTLINE_COORDS.map(([lat, lng]) => toMapCoord(lat, lng))
  L.polygon(coastPts, {
    pane: 'vectorPane',
    color: isDark.value ? '#334155' : '#64748b',
    weight: 1.5,
    fillColor: isDark.value ? '#111b2e' : '#f1f5f9',
    fillOpacity: 1,
    interactive: false
  }).addTo(vectorBaseGroup)

  // Subtle city labels visible in offline mode or while tiles load
  if (activeTileMode.value === 'offline') {
    for (const c of HAINAN_CITY_LABELS) {
      const pos = toMapCoord(c.lat, c.lng)
      L.marker(pos, {
        pane: 'labelPane',
        interactive: false,
        icon: L.divIcon({
          className: 'hainan-city-label',
          html: `<span style="color:${isDark.value ? 'rgba(203,213,225,0.68)' : 'rgba(51,65,85,0.75)'};font-size:${c.major ? '12px' : '10px'};font-weight:${c.major ? 600 : 400};white-space:nowrap;text-shadow:${isDark.value ? '0 1px 3px rgba(0,0,0,0.85)' : '0 1px 2px rgba(255,255,255,0.9)'};">${escapeHtml(c.name)}</span>`,
          iconSize: [40, 16],
          iconAnchor: [20, 8]
        })
      }).addTo(vectorBaseGroup)
    }
  }
}

const applyTileLayer = () => {
  if (!map) return
  if (currentTileLayer) {
    map.removeLayer(currentTileLayer)
    currentTileLayer = null
  }
  tileErrorCount = 0
  onlineTilesReady.value = false
  buildVectorBase()

  if (activeTileMode.value === 'offline') {
    return
  }

  const url =
    activeTileMode.value === 'amap'
      ? 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'

  const tileOptions: L.TileLayerOptions =
    activeTileMode.value === 'amap'
      ? {
          subdomains: ['1', '2', '3', '4'],
          maxZoom: 18,
          minZoom: 7,
          attribution: '&copy; 高德地图'
        }
      : {
          maxZoom: 18,
          minZoom: 7,
          attribution: '&copy; Esri'
        }

  currentTileLayer = L.tileLayer(url, tileOptions)

  currentTileLayer.once('tileload', () => {
    onlineTilesReady.value = true
    buildVectorBase()
  })

  currentTileLayer.on('tileerror', () => {
    tileErrorCount += 1
    if (tileErrorCount >= 6) {
      if (activeTileMode.value === 'esri') {
        fallbackNotice.value = 'Esri 瓦片加载受限，已自动切换高德底图'
        activeTileMode.value = 'amap'
        rebuildAll()
      } else if (activeTileMode.value === 'amap') {
        fallbackNotice.value = '在线瓦片不可达，已切换离线矢量海岸线'
        activeTileMode.value = 'offline'
        rebuildAll()
      }
    }
  })

  currentTileLayer.addTo(map)
}

const drawRoutes = () => {
  if (!routeLinesGroup) return
  routeLinesGroup.clearLayers()
  dayPolylineMap.clear()

  const hasSelection = props.selectedDayNumber !== null

  props.days.forEach((day, idx) => {
    const color = DAY_COLORS[idx % DAY_COLORS.length]
    const isSelected = props.selectedDayNumber === day.dayNumber
    const lines: L.Polyline[] = []

    day.legs.forEach((leg) => {
      const rawPts = getLegCoords(leg.id, leg.reverse)
      if (rawPts.length < 2) return
      const mapped = rawPts.map(([lat, lng]) => toMapCoord(lat, lng))
      const line = L.polyline(mapped, {
        color,
        weight: isSelected ? 6 : hasSelection ? 3.2 : 4.2,
        opacity: isSelected ? 1 : hasSelection ? 0.32 : 0.9,
        lineJoin: 'round',
        lineCap: 'round'
      })
      line.bindTooltip(`D${day.dayNumber} · ${day.title}（${day.distanceKm}km）`, {
        sticky: true,
        direction: 'top'
      })
      line.on('click', () => {
        emit('select-day', day.dayNumber)
      })
      line.addTo(routeLinesGroup!)
      lines.push(line)
    })

    dayPolylineMap.set(day.dayNumber, lines)
  })
}

const drawStartMarker = () => {
  if (!startMarkerGroup) return
  startMarkerGroup.clearLayers()
  const pos = toMapCoord(OFFICIAL_START.lat, OFFICIAL_START.lng)
  const icon = L.divIcon({
    className: 'hainan-start-pin',
    html: `<div style="width:18px;height:18px;border-radius:9999px;background:#ef4444;border:3px solid #fff;box-shadow:0 0 0 5px rgba(239,68,68,0.28);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9]
  })
  const marker = L.marker(pos, { icon, zIndexOffset: 1000 })
  marker.bindPopup(
    `<div style="min-width:190px;font-size:12px;line-height:1.5;">
      <strong>${escapeHtml(OFFICIAL_START.name)}</strong><br/>
      <span style="opacity:.8;">${escapeHtml(OFFICIAL_START.address)}</span><br/>
      <a href="${buildAmapMarkerUrl(OFFICIAL_START.lng, OFFICIAL_START.lat, OFFICIAL_START.name)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">高德地图查看</a>
    </div>`
  )
  marker.addTo(startMarkerGroup)
}

const drawStays = () => {
  if (!stayMarkersGroup) return
  stayMarkersGroup.clearLayers()
  if (!layers.stays) return

  const seen = new Set<string>()
  props.days.forEach((day, idx) => {
    if (seen.has(day.stayStopId)) return
    seen.add(day.stayStopId)
    const stop = HAINAN_STAYS[day.stayStopId]
    const primary = stop?.options[0]
    if (!stop || !primary) return
    const pos = toMapCoord(primary.lat, primary.lng)
    const color = DAY_COLORS[idx % DAY_COLORS.length]
    const marker = L.circleMarker(pos, {
      radius: 6.5,
      color: '#ffffff',
      weight: 2,
      fillColor: color,
      fillOpacity: 1
    })
    marker.bindPopup(
      `<div style="min-width:170px;font-size:12px;line-height:1.5;">
        <strong>宿 · ${escapeHtml(stop.cityName)}</strong><br/>
        <span style="opacity:.8;">D${day.dayNumber} 落脚参考：${escapeHtml(stop.areaNote)}</span>
      </div>`
    )
    marker.on('click', () => emit('select-day', day.dayNumber))
    marker.addTo(stayMarkersGroup!)
  })
}

const drawStations = () => {
  if (!stationMarkersGroup) return
  stationMarkersGroup.clearLayers()
  if (!layers.stations) return

  OFFICIAL_STATIONS.forEach((st) => {
    if (st.id === 'st-0km') return
    const pos = toMapCoord(st.lat, st.lng)
    const marker = L.circleMarker(pos, {
      radius: 4.5,
      color: '#0f172a',
      weight: 1.5,
      fillColor: '#38bdf8',
      fillOpacity: 0.9
    })
    marker.bindPopup(
      `<div style="min-width:170px;font-size:12px;line-height:1.5;">
        <strong>${escapeHtml(st.name)}</strong><br/>
        <span style="opacity:.75;">${escapeHtml(st.city)} · ${escapeHtml(st.kind)}</span><br/>
        <span>${escapeHtml(st.note)}</span>
      </div>`
    )
    marker.addTo(stationMarkersGroup!)
  })
}

const drawSupplies = () => {
  if (!supplyMarkersGroup) return
  supplyMarkersGroup.clearLayers()
  if (!layers.supplies) return

  SUPPLY_POINTS.forEach((sp) => {
    const pos = toMapCoord(sp.lat, sp.lng)
    const fill =
      sp.type === '无补给预警'
        ? '#ef4444'
        : sp.type === '车店维修'
          ? '#f59e0b'
          : '#10b981'
    const marker = L.circleMarker(pos, {
      radius: sp.type === '无补给预警' ? 6 : 4.5,
      color: '#ffffff',
      weight: 1.2,
      fillColor: fill,
      fillOpacity: 0.92
    })
    marker.bindPopup(
      `<div style="min-width:170px;font-size:12px;line-height:1.5;">
        <strong>${escapeHtml(sp.name)}</strong><br/>
        <span style="opacity:.8;">${escapeHtml(sp.type)} · ${escapeHtml(sp.region)}</span><br/>
        <span>${escapeHtml(sp.note)}</span>
      </div>`
    )
    marker.addTo(supplyMarkersGroup!)
  })
}

const drawPhotos = () => {
  if (!photoMarkersGroup) return
  photoMarkersGroup.clearLayers()
  if (!layers.photos) return

  HAINAN_PHOTO_SPOTS.forEach((spot) => {
    const pos = toMapCoord(spot.lat, spot.lng)
    const marker = L.circleMarker(pos, {
      radius: 4.5,
      color: '#ffffff',
      weight: 1.2,
      fillColor: '#a855f7',
      fillOpacity: 0.9
    })
    marker.bindPopup(
      `<div style="min-width:185px;font-size:12px;line-height:1.5;">
        <strong>📷 ${escapeHtml(spot.name)}</strong><br/>
        <span style="opacity:.75;">${escapeHtml(spot.city)} · ${escapeHtml(spot.focalLength)}</span><br/>
        <span>最佳时间：${escapeHtml(spot.bestTime)}</span><br/>
        <a href="${buildAmapMarkerUrl(spot.lng, spot.lat, spot.name)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">高德定位</a>
      </div>`
    )
    marker.addTo(photoMarkersGroup!)
  })
}

const fitAllRoutes = () => {
  if (!map) return
  const allPts: [number, number][] = []
  props.days.forEach((d) => {
    d.legs.forEach((leg) => {
      getLegCoords(leg.id, leg.reverse).forEach(([lat, lng]) => {
        allPts.push(toMapCoord(lat, lng))
      })
    })
  })
  if (allPts.length > 0) {
    map.fitBounds(L.latLngBounds(allPts), { padding: [26, 26], maxZoom: 12 })
  } else {
    map.setView(toMapCoord(19.15, 109.7), 8)
  }
}

const fitSelectedDay = (dayNum: number | null) => {
  if (!map || dayNum === null) return
  const day = props.days.find((d) => d.dayNumber === dayNum)
  if (!day) return
  if (day.legs.length === 0) {
    map.setView(toMapCoord(day.fromCoord.lat, day.fromCoord.lng), 12)
    return
  }
  const pts: [number, number][] = []
  day.legs.forEach((leg) => {
    getLegCoords(leg.id, leg.reverse).forEach(([lat, lng]) => {
      pts.push(toMapCoord(lat, lng))
    })
  })
  if (pts.length > 0) {
    map.fitBounds(L.latLngBounds(pts), { padding: [42, 42], maxZoom: 13 })
  }
}

const rebuildAll = () => {
  if (!map) return
  buildVectorBase()
  applyTileLayer()
  drawRoutes()
  drawStartMarker()
  drawStays()
  drawStations()
  drawSupplies()
  drawPhotos()
}

const setTileMode = (mode: TileMode) => {
  fallbackNotice.value = ''
  activeTileMode.value = mode
  rebuildAll()
  if (props.selectedDayNumber !== null) {
    fitSelectedDay(props.selectedDayNumber)
  } else {
    fitAllRoutes()
  }
}

const toggleLayer = (key: keyof typeof layers) => {
  layers[key] = !layers[key]
  if (key === 'stays') drawStays()
  if (key === 'stations') drawStations()
  if (key === 'supplies') drawSupplies()
  if (key === 'photos') drawPhotos()
}

const focusCoordinate = (lat: number, lng: number, label?: string) => {
  if (!map || !focusMarkerGroup) return
  focusMarkerGroup.clearLayers()
  const pos = toMapCoord(lat, lng)
  const marker = L.circleMarker(pos, {
    radius: 9,
    color: '#ffffff',
    weight: 2.5,
    fillColor: '#f97316',
    fillOpacity: 0.95
  })
  if (label) {
    marker.bindPopup(
      `<div style="font-size:12px;"><strong>${escapeHtml(label)}</strong><br/><a href="${buildAmapMarkerUrl(lng, lat, label)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">高德查看</a></div>`
    )
  }
  marker.addTo(focusMarkerGroup)
  map.setView(pos, 13, { animate: true })
  if (label) marker.openPopup()
}

defineExpose({ focusCoordinate, fitAllRoutes })

onMounted(() => {
  if (!mapEl.value) return
  map = L.map(mapEl.value, {
    center: [19.15, 109.7],
    zoom: 8,
    minZoom: 7,
    maxZoom: 17,
    zoomControl: true,
    scrollWheelZoom: false
  })

  map.createPane('vectorPane')
  const vPane = map.getPane('vectorPane')
  if (vPane) vPane.style.zIndex = '150'

  map.createPane('labelPane')
  const lPane = map.getPane('labelPane')
  if (lPane) lPane.style.zIndex = '250'

  vectorBaseGroup = L.layerGroup().addTo(map)
  routeLinesGroup = L.layerGroup().addTo(map)
  stationMarkersGroup = L.layerGroup().addTo(map)
  supplyMarkersGroup = L.layerGroup().addTo(map)
  photoMarkersGroup = L.layerGroup().addTo(map)
  stayMarkersGroup = L.layerGroup().addTo(map)
  startMarkerGroup = L.layerGroup().addTo(map)
  focusMarkerGroup = L.layerGroup().addTo(map)

  rebuildAll()
  fitAllRoutes()

  // Fix sizing after CSS transitions
  setTimeout(() => map?.invalidateSize(), 250)
})

onUnmounted(() => {
  map?.remove()
  map = null
})

watch(
  () => [props.routeId, props.days],
  () => {
    if (!map) return
    drawRoutes()
    drawStays()
    focusMarkerGroup?.clearLayers()
    fitAllRoutes()
  }
)

watch(
  () => props.selectedDayNumber,
  (dayNum) => {
    if (!map) return
    drawRoutes()
    if (dayNum !== null) {
      fitSelectedDay(dayNum)
    }
  }
)

watch(isDark, () => {
  if (!map) return
  buildVectorBase()
})
</script>

<style scoped>
.hainan-map-dark-tiles :deep(img.leaflet-tile) {
  filter: invert(92%) hue-rotate(180deg) brightness(90%) contrast(92%) saturate(85%);
}
.hainan-map-container :deep(.leaflet-popup-content-wrapper) {
  border-radius: 0.75rem;
  font-family: inherit;
  background: var(--modal-bg);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
}
.hainan-map-container :deep(.leaflet-popup-tip) {
  background: var(--modal-bg);
}
.hainan-map-container :deep(.leaflet-popup-content a) {
  color: var(--accent) !important;
}
.hainan-map-container :deep(.leaflet-control-attribution) {
  font-size: 10px;
  opacity: 0.72;
}
</style>
