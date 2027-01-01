<template>
  <div class="space-y-3.5">
    <!-- Map Toolbar -->
    <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-2 text-xs">
      <!-- Base Map Mode Switcher -->
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="底图切换">
        <button
          v-for="mode in baseModes"
          :key="mode.id"
          type="button"
          class="px-2.5 py-1 rounded-full border transition-all cursor-pointer min-h-[30px] whitespace-nowrap"
          :style="
            activeTileMode === mode.id
              ? {
                  background: 'rgba(248, 250, 252, 0.96)',
                  color: '#0f172a',
                  borderColor: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: 600,
                  boxShadow: '0 2px 10px rgba(15, 23, 42, 0.25)'
                }
              : {
                  background: 'rgba(15, 23, 42, 0.72)',
                  color: '#cbd5e1',
                  borderColor: 'rgba(148, 163, 184, 0.28)'
                }
          "
          @click="setTileMode(mode.id)"
        >
          {{ mode.label }}
        </button>
        <span
          v-if="fallbackNotice"
          class="px-2.5 py-1 rounded-full border text-[11px] whitespace-nowrap"
          style="border-color: rgba(251, 191, 36, 0.45); color: #fde68a; background: rgba(15, 23, 42, 0.8);"
        >
          {{ fallbackNotice }}
        </span>
      </div>

      <!-- 5 Cyan-Blue Capsule Layer Toggles -->
      <div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="图层开关">
        <button
          v-for="t in layerToggles"
          :key="t.key"
          type="button"
          class="px-2.5 py-1 rounded-full border transition-all cursor-pointer min-h-[30px] inline-flex items-center gap-1.5 whitespace-nowrap"
          :style="
            layers[t.key]
              ? {
                  background: 'linear-gradient(135deg, #22d3ee, #0ea5e9)',
                  color: '#04202c',
                  borderColor: 'rgba(125, 211, 252, 0.95)',
                  fontWeight: 600,
                  boxShadow: '0 4px 14px rgba(14, 165, 233, 0.35)'
                }
              : {
                  background: 'rgba(15, 23, 42, 0.78)',
                  color: '#cbd5e1',
                  borderColor: 'rgba(56, 189, 248, 0.32)',
                  fontWeight: 500
                }
          "
          @click="toggleLayer(t.key)"
        >
          <span
            class="w-2 h-2 rounded-full flex-shrink-0"
            :style="{ background: layers[t.key] ? '#04202c' : t.dotColor }"
          ></span>
          <span>{{ t.label }}</span>
        </button>

        <button
          type="button"
          class="px-2.5 py-1 rounded-full border transition-all cursor-pointer min-h-[30px] whitespace-nowrap"
          style="background: rgba(15, 23, 42, 0.82); color: #e2e8f0; border-color: rgba(148, 163, 184, 0.38); font-weight: 500;"
          @click="fitAllRoutes"
        >
          查看全程
        </button>
      </div>
    </div>

    <!-- Padded Large-Radius Outer Showcase Frame -->
    <div
      class="rounded-[28px] p-2 sm:p-3.5 border"
      style="background: rgba(15, 23, 42, 0.56); border-color: rgba(255, 255, 255, 0.14); box-shadow: 0 22px 54px rgba(0, 0, 0, 0.38), inset 0 1px 1px rgba(255, 255, 255, 0.12);"
    >
      <!-- Bright Light Inner Map Canvas (Always Light for Crisp Contrast) -->
      <div
        class="hainan-map-container relative z-0 isolate rounded-3xl overflow-hidden border"
        style="border-color: rgba(255, 255, 255, 0.7); background: #aad3df;"
      >
        <div
          ref="mapEl"
          class="w-full h-[380px] sm:h-[490px] lg:h-[560px]"
        ></div>

        <!-- Bottom-Left Light Status Pill -->
        <div
          class="absolute bottom-2.5 left-2.5 z-[400] px-3 py-1 rounded-full text-[11px] pointer-events-none font-medium"
          style="background: rgba(255, 255, 255, 0.92); color: #0f172a; border: 1px solid rgba(15, 23, 42, 0.14); box-shadow: 0 2px 8px rgba(15, 23, 42, 0.14);"
        >
          {{ baseBadgeText }} · 道路几何非实测 GPS
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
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

type TileMode = 'osm' | 'amap' | 'esri' | 'offline'

interface PitfallPin {
  id: string
  label: string
  shortLabel: string
  level: '高危' | '注意'
  lat: number
  lng: number
  detail: string
  major?: boolean
}

interface LabelCandidate {
  id: string
  priority: number // lower = higher priority
  lat: number
  lng: number
  text: string
  accent: string
  bg: string
  border: string
  textColor: string
  fontSize: number
  markerRadius: number
  minZoom: number
  onClick: () => void
}

const props = defineProps<{
  days: RouteDay[]
  selectedDayNumber: number | null
  routeId: string
}>()

const emit = defineEmits<{
  (e: 'select-day', dayNumber: number): void
}>()

const mapEl = ref<HTMLElement | null>(null)
const activeTileMode = ref<TileMode>('osm')
const fallbackNotice = ref('')
const onlineTilesReady = ref(false)
let tileErrorCount = 0

const baseModes: { id: TileMode; label: string }[] = [
  { id: 'osm', label: 'OSM 浅色底图' },
  { id: 'amap', label: '高德中文底图' },
  { id: 'esri', label: 'Esri 浅色路网' },
  { id: 'offline', label: '离线矢量' }
]

const baseBadgeText = computed(() => {
  switch (activeTileMode.value) {
    case 'osm':
      return 'OSM 标准浅色底图（WGS-84）'
    case 'amap':
      return '高德中文底图（GCJ-02 已对齐）'
    case 'esri':
      return 'Esri 浅色路网（WGS-84）'
    default:
      return '离线浅色矢量海岸线'
  }
})

const layers = reactive({
  stays: true,
  photos: true,
  supplies: false,
  pitfalls: true,
  stations: true
})

const layerToggles: { key: keyof typeof layers; label: string; dotColor: string }[] = [
  { key: 'stays', label: '每日目的地', dotColor: '#3b82f6' },
  { key: 'photos', label: '打卡点', dotColor: '#a855f7' },
  { key: 'supplies', label: '补给·驿站', dotColor: '#10b981' },
  { key: 'pitfalls', label: '避坑路段', dotColor: '#ef4444' },
  { key: 'stations', label: '官方驿站·观景台', dotColor: '#06b6d4' }
]

const SHORT_STOP_NAMES: Record<string, string> = {
  haikou: '新海港广场',
  lingao: '临高角',
  yangpu: '洋浦·海花岛',
  qiziwan: '棋子湾',
  dongfang: '东方鱼鳞洲',
  longmuwan: '龙沐湾',
  yinggehai: '莺歌海',
  sanya: '三亚湾',
  lingshui: '陵水',
  xinglong: '兴隆·石梅湾',
  boao: '博鳌',
  longlou: '文昌龙楼',
  mulanwan: '木兰湾',
  puqian: '铺前老街',
  tunchang: '屯昌',
  qiongzhong: '琼中',
  wuzhishan: '五指山',
  baoting: '保亭',
  jianfengling: '尖峰岭',
  bawangling: '霸王岭',
  baisha: '白沙'
}

const SIGNATURE_PHOTO_IDS = new Set([10, 15, 17, 21, 26, 31, 32, 39, 41])

const SIGNATURE_PHOTO_SHORT: Record<number, string> = {
  10: '千年古盐田',
  15: '棋子湾黑礁',
  17: '鱼鳞洲灯塔',
  21: '龙沐湾落日',
  26: '椰梦长廊',
  31: '日月湾S弯',
  32: '石梅湾',
  39: '木兰湾灯塔',
  41: '五指山阿陀岭'
}

const PITFALL_PINS: PitfallPin[] = [
  {
    id: 'pf-g98',
    label: 'G98 环岛高速禁行',
    shortLabel: 'G98禁行',
    level: '高危',
    lat: 19.72,
    lng: 110.22,
    detail: 'G98 全线对自行车禁行且车速极快，高德导航务必选择「骑行模式」或开启「不走高速」。',
    major: true
  },
  {
    id: 'pf-shiji',
    label: '世纪大桥横风/限行',
    shortLabel: '世纪大桥慎行',
    level: '高危',
    lat: 20.056,
    lng: 110.323,
    detail: '世纪大桥坡陡横风强且非机动车通行规定存在调整风险，新海港西行直接走滨海大道无需过桥。',
    major: false
  },
  {
    id: 'pf-sw-gap',
    label: '感恩角→龙沐湾 45km无补给',
    shortLabel: '45km无补给',
    level: '注意',
    lat: 18.789,
    lng: 108.679,
    detail: '原生态渔港沿海线商铺极少且日晒风大，请在东方八所镇补满 2L 水与高热量零食。',
    major: true
  },
  {
    id: 'pf-mulan-gap',
    label: '月亮湾→木兰湾 30km无补给',
    shortLabel: '30km无补给',
    level: '注意',
    lat: 19.96,
    lng: 110.82,
    detail: '风车海岸风光极佳但村镇稀疏、侧风强，请在龙楼镇补足 1.5–2L 水。',
    major: true
  },
  {
    id: 'pf-niuling',
    label: '牛岭长坡/急下坡',
    shortLabel: '牛岭陡坡',
    level: '注意',
    lat: 18.587,
    lng: 110.193,
    detail: '陵水→兴隆需翻越牛岭山脊，爬坡留力、长下坡点刹控速。',
    major: false
  },
  {
    id: 'pf-atuoling',
    label: '阿陀岭湿滑陡坡/无补给',
    shortLabel: '阿陀岭陡坡',
    level: '高危',
    lat: 18.885,
    lng: 109.685,
    detail: '中线最大爬坡段，雨后路面湿滑且弯道急，严禁高速压弯放坡，琼中提前补满双水壶。',
    major: true
  }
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
let pitfallMarkersGroup: L.LayerGroup | null = null
let focusMarkerGroup: L.LayerGroup | null = null
let smartLabelsGroup: L.LayerGroup | null = null

const markerLookup = new Map<string, L.Layer>()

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

  if (activeTileMode.value !== 'offline' && onlineTilesReady.value) {
    return
  }

  const coastPts = HAINAN_COASTLINE_COORDS.map(([lat, lng]) => toMapCoord(lat, lng))
  L.polygon(coastPts, {
    pane: 'vectorPane',
    color: '#64748b',
    weight: 1.8,
    fillColor: '#e6f0dc',
    fillOpacity: 1,
    interactive: false
  }).addTo(vectorBaseGroup)

  if (activeTileMode.value === 'offline') {
    for (const c of HAINAN_CITY_LABELS) {
      const pos = toMapCoord(c.lat, c.lng)
      L.marker(pos, {
        pane: 'offlineCityPane',
        interactive: false,
        icon: L.divIcon({
          className: 'hainan-city-label',
          html: `<span style="color:#334155;font-size:${c.major ? '12px' : '10.5px'};font-weight:${c.major ? 700 : 500};white-space:nowrap;text-shadow:0 0 3px #fff,0 0 5px #fff;">${escapeHtml(c.name)}</span>`,
          iconSize: [44, 16],
          iconAnchor: [22, 8]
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

  let url = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
  let opts: L.TileLayerOptions = {
    maxZoom: 19,
    minZoom: 7,
    attribution: '&copy; OpenStreetMap contributors'
  }

  if (activeTileMode.value === 'amap') {
    url = 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}'
    opts = {
      subdomains: ['1', '2', '3', '4'],
      maxZoom: 18,
      minZoom: 7,
      attribution: '&copy; 高德地图'
    }
  } else if (activeTileMode.value === 'esri') {
    url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
    opts = {
      maxZoom: 18,
      minZoom: 7,
      attribution: '&copy; Esri'
    }
  }

  currentTileLayer = L.tileLayer(url, opts)

  currentTileLayer.once('tileload', () => {
    onlineTilesReady.value = true
    buildVectorBase()
  })

  currentTileLayer.on('tileerror', () => {
    tileErrorCount += 1
    if (tileErrorCount >= 6) {
      if (activeTileMode.value === 'osm') {
        fallbackNotice.value = 'OSM 瓦片受限，已自动切换 Esri 浅色路网'
        activeTileMode.value = 'esri'
        rebuildAll()
      } else if (activeTileMode.value === 'esri') {
        fallbackNotice.value = 'Esri 瓦片受限，已自动切换高德中文底图'
        activeTileMode.value = 'amap'
        rebuildAll()
      } else if (activeTileMode.value === 'amap') {
        fallbackNotice.value = '在线瓦片不可达，已切换离线浅色矢量'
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

  const hasSelection = props.selectedDayNumber !== null

  props.days.forEach((day, idx) => {
    const color = DAY_COLORS[idx % DAY_COLORS.length]
    const isSelected = props.selectedDayNumber === day.dayNumber

    day.legs.forEach((leg) => {
      const rawPts = getLegCoords(leg.id, leg.reverse)
      if (rawPts.length < 2) return
      const mapped = rawPts.map(([lat, lng]) => toMapCoord(lat, lng))

      // White casing underlay to make routes pop crisply on light map
      L.polyline(mapped, {
        color: '#ffffff',
        weight: isSelected ? 10.5 : hasSelection ? 6.5 : 9,
        opacity: isSelected ? 1 : hasSelection ? 0.55 : 0.95,
        lineJoin: 'round',
        lineCap: 'round',
        interactive: false
      }).addTo(routeLinesGroup!)

      // Vivid day-colored rounded stroke on top
      const line = L.polyline(mapped, {
        color,
        weight: isSelected ? 6.5 : hasSelection ? 3.8 : 5.5,
        opacity: isSelected ? 1 : hasSelection ? 0.42 : 0.98,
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
    })
  })
}

const drawStartMarker = () => {
  if (!startMarkerGroup) return
  startMarkerGroup.clearLayers()
  const pos = toMapCoord(OFFICIAL_START.lat, OFFICIAL_START.lng)
  const icon = L.divIcon({
    className: 'hainan-start-pin',
    html: `<div style="width:22px;height:22px;border-radius:9999px;background:#ef4444;border:3px solid #ffffff;box-shadow:0 0 0 5px rgba(239,68,68,0.28),0 2px 6px rgba(15,23,42,0.35);display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:700;">起</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  })
  const marker = L.marker(pos, { icon, zIndexOffset: 1000 })
  marker.bindPopup(
    `<div style="min-width:200px;font-size:12px;line-height:1.55;color:#0f172a;">
      <strong>${escapeHtml(OFFICIAL_START.name)}</strong><br/>
      <span style="color:#475569;">${escapeHtml(OFFICIAL_START.address)}</span><br/>
      <a href="${buildAmapMarkerUrl(OFFICIAL_START.lng, OFFICIAL_START.lat, OFFICIAL_START.name)}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:600;text-decoration:underline;">高德地图查看</a>
    </div>`
  )
  marker.addTo(startMarkerGroup)
  markerLookup.set('start', marker)
}

const drawStays = () => {
  if (!stayMarkersGroup) return
  stayMarkersGroup.clearLayers()
  if (!layers.stays) return

  const seenStops = new Set<string>()
  props.days.forEach((day) => {
    if (day.stayStopId === 'haikou' && day.dayNumber === props.days.length) return
    if (seenStops.has(day.stayStopId)) return
    seenStops.add(day.stayStopId)
    const stop = HAINAN_STAYS[day.stayStopId]
    const primary = stop?.options[0]
    if (!stop || !primary) return
    const pos = toMapCoord(primary.lat, primary.lng)
    const isSelected = props.selectedDayNumber === day.dayNumber
    const size = isSelected ? 19 : 16
    const icon = L.divIcon({
      className: 'hainan-stay-pin',
      html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:#2563eb;border:3px solid #ffffff;box-shadow:0 2px 7px rgba(15,23,42,0.38)${isSelected ? ',0 0 0 4px rgba(37,99,235,0.28)' : ''};transition:transform 0.15s;"></div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    })
    const marker = L.marker(pos, { icon, zIndexOffset: isSelected ? 800 : 500 })
    marker.bindPopup(
      `<div style="min-width:190px;font-size:12px;line-height:1.55;color:#0f172a;">
        <strong>D${day.dayNumber} · ${escapeHtml(stop.cityName)}</strong><br/>
        <span style="color:#475569;">${escapeHtml(day.title)}（${day.distanceKm} km）</span><br/>
        <span style="color:#64748b;">${escapeHtml(stop.areaNote)}</span>
      </div>`
    )
    marker.on('click', () => emit('select-day', day.dayNumber))
    marker.addTo(stayMarkersGroup!)
    markerLookup.set(`stay-${day.dayNumber}`, marker)
  })
}

const drawStations = () => {
  if (!stationMarkersGroup) return
  stationMarkersGroup.clearLayers()
  if (!layers.stations) return

  OFFICIAL_STATIONS.forEach((st) => {
    if (st.id === 'st-0km') return
    const pos = toMapCoord(st.lat, st.lng)
    const icon = L.divIcon({
      className: 'hainan-station-pin',
      html: `<div style="width:12px;height:12px;transform:rotate(45deg);border-radius:2px;background:#0891b2;border:2px solid #ffffff;box-shadow:0 1px 4px rgba(15,23,42,0.32);"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    })
    const marker = L.marker(pos, { icon, zIndexOffset: 300 })
    marker.bindPopup(
      `<div style="min-width:185px;font-size:12px;line-height:1.55;color:#0f172a;">
        <strong>${escapeHtml(st.name)}</strong><br/>
        <span style="color:#0891b2;font-weight:600;">${escapeHtml(st.city)} · ${escapeHtml(st.kind)}</span><br/>
        <span style="color:#475569;">${escapeHtml(st.note)}</span>
      </div>`
    )
    marker.addTo(stationMarkersGroup!)
    markerLookup.set(`station-${st.id}`, marker)
  })
}

const drawSupplies = () => {
  if (!supplyMarkersGroup) return
  supplyMarkersGroup.clearLayers()
  if (!layers.supplies) return

  SUPPLY_POINTS.forEach((sp) => {
    if (sp.type === '无补给预警') return
    const pos = toMapCoord(sp.lat, sp.lng)
    const bg = sp.type === '车店维修' ? '#d97706' : '#059669'
    const glyph = sp.type === '车店维修' ? '修' : '补'
    const icon = L.divIcon({
      className: 'hainan-supply-pin',
      html: `<div style="width:16px;height:16px;border-radius:9999px;background:${bg};border:2px solid #ffffff;box-shadow:0 1px 5px rgba(15,23,42,0.34);color:#fff;font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;">${glyph}</div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    })
    const marker = L.marker(pos, { icon, zIndexOffset: 350 })
    marker.bindPopup(
      `<div style="min-width:185px;font-size:12px;line-height:1.55;color:#0f172a;">
        <strong>${escapeHtml(sp.name)}</strong><br/>
        <span style="color:${bg};font-weight:600;">${escapeHtml(sp.type)} · ${escapeHtml(sp.region)}</span><br/>
        <span style="color:#475569;">${escapeHtml(sp.note)}</span>
      </div>`
    )
    marker.addTo(supplyMarkersGroup!)
    markerLookup.set(`supply-${sp.id}`, marker)
  })
}

const drawPhotos = () => {
  if (!photoMarkersGroup) return
  photoMarkersGroup.clearLayers()
  if (!layers.photos) return

  HAINAN_PHOTO_SPOTS.forEach((spot) => {
    const pos = toMapCoord(spot.lat, spot.lng)
    const isSig = SIGNATURE_PHOTO_IDS.has(spot.id)
    const size = isSig ? 15 : 11
    const icon = L.divIcon({
      className: 'hainan-photo-pin',
      html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:#9333ea;border:${isSig ? '2.5px' : '2px'} solid #ffffff;box-shadow:0 1px 5px rgba(15,23,42,0.34);display:flex;align-items:center;justify-content:center;"><span style="width:${isSig ? '5px' : '3px'};height:${isSig ? '5px' : '3px'};border-radius:9999px;background:#fff;"></span></div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    })
    const marker = L.marker(pos, { icon, zIndexOffset: isSig ? 420 : 280 })
    marker.bindPopup(
      `<div style="min-width:195px;font-size:12px;line-height:1.55;color:#0f172a;">
        <strong>📷 ${escapeHtml(spot.name)}</strong><br/>
        <span style="color:#7e22ce;font-weight:600;">${escapeHtml(spot.city)} · ${escapeHtml(spot.focalLength)}</span><br/>
        <span style="color:#475569;">最佳时间：${escapeHtml(spot.bestTime)}</span><br/>
        <a href="${buildAmapMarkerUrl(spot.lng, spot.lat, spot.name)}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:600;text-decoration:underline;">高德定位</a>
      </div>`
    )
    marker.addTo(photoMarkersGroup!)
    markerLookup.set(`photo-${spot.id}`, marker)
  })
}

const drawPitfalls = () => {
  if (!pitfallMarkersGroup) return
  pitfallMarkersGroup.clearLayers()
  if (!layers.pitfalls) return

  PITFALL_PINS.forEach((pf) => {
    const pos = toMapCoord(pf.lat, pf.lng)
    const fill = pf.level === '高危' ? '#dc2626' : '#f59e0b'
    const icon = L.divIcon({
      className: 'hainan-pitfall-pin',
      html: `<svg width="20" height="19" viewBox="0 0 24 22" style="filter:drop-shadow(0 1px 3px rgba(15,23,42,0.45));"><path d="M12 1.5L22.5 20H1.5L12 1.5z" fill="${fill}" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/><text x="12" y="17.2" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="sans-serif">!</text></svg>`,
      iconSize: [20, 19],
      iconAnchor: [10, 10]
    })
    const marker = L.marker(pos, { icon, zIndexOffset: 650 })
    marker.bindPopup(
      `<div style="min-width:195px;font-size:12px;line-height:1.55;color:#0f172a;">
        <strong style="color:${fill};">⚠ ${escapeHtml(pf.label)}</strong><br/>
        <span style="color:#475569;">${escapeHtml(pf.detail)}</span>
      </div>`
    )
    marker.addTo(pitfallMarkersGroup!)
    markerLookup.set(`pitfall-${pf.id}`, marker)
  })
}

// Compute approximate pixel width of mixed CJK/ASCII text
const estimateTextWidth = (text: string, fontSize: number): number => {
  let w = 0
  for (const ch of text) {
    w += ch.charCodeAt(0) > 127 ? fontSize * 1.02 : fontSize * 0.6
  }
  return w + 16
}

interface Box {
  x1: number
  y1: number
  x2: number
  y2: number
}

const boxesOverlap = (a: Box, b: Box, pad = 3): boolean =>
  !(a.x2 + pad <= b.x1 || b.x2 + pad <= a.x1 || a.y2 + pad <= b.y1 || b.y2 + pad <= a.y1)

const renderSmartLabels = () => {
  if (!map || !smartLabelsGroup) return
  smartLabelsGroup.clearLayers()

  const zoom = map.getZoom()
  const size = map.getSize()
  const candidates: LabelCandidate[] = []

  // P1: Official Start (Always visible)
  candidates.push({
    id: 'start',
    priority: 1,
    lat: OFFICIAL_START.lat,
    lng: OFFICIAL_START.lng,
    text: '官方起点·新海港广场',
    accent: '#ef4444',
    bg: 'rgba(255, 255, 255, 0.96)',
    border: 'rgba(239, 68, 68, 0.55)',
    textColor: '#991b1b',
    fontSize: 11.5,
    markerRadius: 13,
    minZoom: 7,
    onClick: () => markerLookup.get('start')?.openPopup()
  })

  // P2: Daily Destinations (Always prioritized at full-island zoom)
  if (layers.stays) {
    const seenStops = new Set<string>()
    props.days.forEach((day) => {
      if (day.stayStopId === 'haikou' && day.dayNumber === props.days.length) return
      if (seenStops.has(day.stayStopId)) return
      seenStops.add(day.stayStopId)
      const stop = HAINAN_STAYS[day.stayStopId]
      const primary = stop?.options[0]
      if (!stop || !primary) return
      const shortName = SHORT_STOP_NAMES[day.stayStopId] ?? stop.cityName.split(/[（·]/)[0]
      candidates.push({
        id: `stay-${day.dayNumber}`,
        priority: 2,
        lat: primary.lat,
        lng: primary.lng,
        text: `D${day.dayNumber} ${shortName}`,
        accent: '#2563eb',
        bg: 'rgba(255, 255, 255, 0.95)',
        border: 'rgba(37, 99, 235, 0.42)',
        textColor: '#0f172a',
        fontSize: 11.5,
        markerRadius: 10,
        minZoom: 7,
        onClick: () => {
          emit('select-day', day.dayNumber)
          markerLookup.get(`stay-${day.dayNumber}`)?.openPopup()
        }
      })
    })
  }

  // P3: Pitfall Labels
  if (layers.pitfalls) {
    PITFALL_PINS.forEach((pf) => {
      candidates.push({
        id: `pitfall-${pf.id}`,
        priority: pf.major ? 3 : 4.5,
        lat: pf.lat,
        lng: pf.lng,
        text: zoom >= 10 ? pf.label : pf.shortLabel,
        accent: pf.level === '高危' ? '#dc2626' : '#d97706',
        bg: 'rgba(255, 251, 235, 0.95)',
        border: pf.level === '高危' ? 'rgba(220, 38, 38, 0.45)' : 'rgba(217, 119, 6, 0.45)',
        textColor: pf.level === '高危' ? '#991b1b' : '#92400e',
        fontSize: 10.5,
        markerRadius: 10,
        minZoom: pf.major ? 8 : 10,
        onClick: () => markerLookup.get(`pitfall-${pf.id}`)?.openPopup()
      })
    })
  }

  // P4: Signature Photo Spots (full-island) + All Photo Spots (zoom >= 10)
  if (layers.photos) {
    HAINAN_PHOTO_SPOTS.forEach((spot) => {
      const isSig = SIGNATURE_PHOTO_IDS.has(spot.id)
      if (!isSig && zoom < 10) return
      candidates.push({
        id: `photo-${spot.id}`,
        priority: isSig ? 3.5 : 5.5,
        lat: spot.lat,
        lng: spot.lng,
        text: isSig && zoom < 10 ? (SIGNATURE_PHOTO_SHORT[spot.id] ?? spot.name) : spot.name,
        accent: '#9333ea',
        bg: 'rgba(255, 255, 255, 0.92)',
        border: 'rgba(147, 51, 234, 0.35)',
        textColor: '#3b0764',
        fontSize: 10.5,
        markerRadius: 8,
        minZoom: isSig ? 8 : 10,
        onClick: () => markerLookup.get(`photo-${spot.id}`)?.openPopup()
      })
    })
  }

  // P5: Official Stations (shown when zoomed in >= 10)
  if (layers.stations && zoom >= 10) {
    OFFICIAL_STATIONS.forEach((st) => {
      if (st.id === 'st-0km') return
      candidates.push({
        id: `station-${st.id}`,
        priority: 6,
        lat: st.lat,
        lng: st.lng,
        text: st.name,
        accent: '#0891b2',
        bg: 'rgba(240, 249, 255, 0.94)',
        border: 'rgba(8, 145, 178, 0.35)',
        textColor: '#0c4a6e',
        fontSize: 10,
        markerRadius: 7,
        minZoom: 10,
        onClick: () => markerLookup.get(`station-${st.id}`)?.openPopup()
      })
    })
  }

  // P6: Supply Points (shown when zoomed in >= 10)
  if (layers.supplies && zoom >= 10) {
    SUPPLY_POINTS.forEach((sp) => {
      if (sp.type === '无补给预警') return
      candidates.push({
        id: `supply-${sp.id}`,
        priority: 6.5,
        lat: sp.lat,
        lng: sp.lng,
        text: sp.name,
        accent: sp.type === '车店维修' ? '#d97706' : '#059669',
        bg: 'rgba(236, 253, 245, 0.94)',
        border: 'rgba(5, 150, 105, 0.35)',
        textColor: '#064e3b',
        fontSize: 10,
        markerRadius: 8,
        minZoom: 10,
        onClick: () => markerLookup.get(`supply-${sp.id}`)?.openPopup()
      })
    })
  }

  const eligible = candidates
    .filter((c) => zoom >= c.minZoom)
    .sort((a, b) => a.priority - b.priority)

  // Center of Hainan to push coastal labels outward into open sea
  const islandCenter = map.latLngToContainerPoint(toMapCoord(19.18, 109.72))
  const occupiedBoxes: Box[] = []

  // Reserve high-priority dot footprints so labels don't cover dots
  eligible.forEach((c) => {
    if (c.priority <= 2) {
      const p = map!.latLngToContainerPoint(toMapCoord(c.lat, c.lng))
      occupiedBoxes.push({
        x1: p.x - c.markerRadius,
        y1: p.y - c.markerRadius,
        x2: p.x + c.markerRadius,
        y2: p.y + c.markerRadius
      })
    }
  })

  for (const c of eligible) {
    const pos = toMapCoord(c.lat, c.lng)
    const pt = map.latLngToContainerPoint(pos)
    // Skip labels well outside visible viewport
    if (pt.x < -40 || pt.x > size.x + 40 || pt.y < -30 || pt.y > size.y + 30) continue

    const w = estimateTextWidth(c.text, c.fontSize)
    const h = c.fontSize + 9
    const gap = c.markerRadius + 5

    // Outward preferred direction vector from island center
    const dx = pt.x - islandCenter.x
    const dy = pt.y - islandCenter.y
    const preferRight = dx >= 0
    const preferBottom = dy >= 0

    // Ordered placement offsets: outward first, then alternates
    const candidatesOffsets: [number, number][] = [
      // Straight outward along dominant axis
      Math.abs(dx) >= Math.abs(dy)
        ? preferRight
          ? [gap, -h / 2]
          : [-gap - w, -h / 2]
        : preferBottom
          ? [-w / 2, gap]
          : [-w / 2, -gap - h],
      // Secondary outward diagonal
      [preferRight ? gap : -gap - w, preferBottom ? gap - 2 : -gap - h + 2],
      // Straight top / bottom / left / right alternatives
      [-w / 2, -gap - h],
      [-w / 2, gap],
      [gap, -h / 2],
      [-gap - w, -h / 2],
      [gap, gap - 2],
      [-gap - w, gap - 2],
      [gap, -gap - h + 2],
      [-gap - w, -gap - h + 2],
      // Wider outward nudge for dense hubs
      [preferRight ? gap + 12 : -gap - w - 12, -h / 2],
      [-w / 2, preferBottom ? gap + 12 : -gap - h - 12]
    ]

    let placedBox: Box | null = null
    let chosenOffset: [number, number] | null = null

    for (const [ox, oy] of candidatesOffsets) {
      const box: Box = { x1: pt.x + ox, y1: pt.y + oy, x2: pt.x + ox + w, y2: pt.y + oy + h }
      // Keep inside viewport bounds
      if (box.x1 < 6 || box.y1 < 6 || box.x2 > size.x - 6 || box.y2 > size.y - 34) continue
      const collides = occupiedBoxes.some((b) => boxesOverlap(box, b, 3))
      if (!collides) {
        placedBox = box
        chosenOffset = [ox, oy]
        break
      }
    }

    // Never drop P1 Official Start even on cramped mobile viewports
    if (!placedBox && c.priority === 1) {
      const ox = Math.min(Math.max(8 - pt.x, -w / 2), size.x - w - 8 - pt.x)
      const oy = pt.y > 42 ? -gap - h : gap
      placedBox = { x1: pt.x + ox, y1: pt.y + oy, x2: pt.x + ox + w, y2: pt.y + oy + h }
      chosenOffset = [ox, oy]
    }

    if (!placedBox || !chosenOffset) continue
    occupiedBoxes.push(placedBox)

    const [ox, oy] = chosenOffset
    const labelIcon = L.divIcon({
      className: 'hainan-perm-label',
      html: `<div class="hainan-label-pill" style="background:${c.bg};border-color:${c.border};color:${c.textColor};font-size:${c.fontSize}px;">
        <span style="width:6px;height:6px;border-radius:9999px;background:${c.accent};flex-shrink:0;"></span>
        <span>${escapeHtml(c.text)}</span>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [-ox, -oy]
    })

    const lblMarker = L.marker(pos, {
      pane: 'labelPane',
      icon: labelIcon,
      zIndexOffset: 1000 - Math.round(c.priority * 50)
    })
    lblMarker.on('click', c.onClick)
    lblMarker.addTo(smartLabelsGroup)
  }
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
    map.fitBounds(L.latLngBounds(allPts), { padding: [36, 36], maxZoom: 12 })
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
    map.fitBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 13 })
  }
}

const rebuildAll = () => {
  if (!map) return
  markerLookup.clear()
  buildVectorBase()
  applyTileLayer()
  drawRoutes()
  drawStartMarker()
  drawStays()
  drawStations()
  drawSupplies()
  drawPhotos()
  drawPitfalls()
  renderSmartLabels()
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
  if (key === 'pitfalls') drawPitfalls()
  renderSmartLabels()
}

const focusCoordinate = (lat: number, lng: number, label?: string) => {
  if (!map || !focusMarkerGroup) return
  focusMarkerGroup.clearLayers()
  const pos = toMapCoord(lat, lng)
  const marker = L.circleMarker(pos, {
    radius: 10,
    color: '#ffffff',
    weight: 3,
    fillColor: '#f97316',
    fillOpacity: 1
  })
  if (label) {
    marker.bindPopup(
      `<div style="font-size:12px;color:#0f172a;"><strong>${escapeHtml(label)}</strong><br/><a href="${buildAmapMarkerUrl(lng, lat, label)}" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:600;text-decoration:underline;">高德查看</a></div>`
    )
  }
  marker.addTo(focusMarkerGroup)
  map.setView(pos, 13, { animate: true })
  if (label) marker.openPopup()
}

defineExpose({ focusCoordinate, fitAllRoutes })

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  if (!mapEl.value) return
  map = L.map(mapEl.value, {
    center: [19.15, 109.7],
    zoom: 8,
    minZoom: 7,
    maxZoom: 19,
    zoomControl: true,
    scrollWheelZoom: false
  })

  map.createPane('vectorPane')
  const vPane = map.getPane('vectorPane')
  if (vPane) vPane.style.zIndex = '150'

  map.createPane('offlineCityPane')
  const cPane = map.getPane('offlineCityPane')
  if (cPane) cPane.style.zIndex = '240'

  map.createPane('labelPane')
  const lPane = map.getPane('labelPane')
  if (lPane) lPane.style.zIndex = '620'

  vectorBaseGroup = L.layerGroup().addTo(map)
  routeLinesGroup = L.layerGroup().addTo(map)
  stationMarkersGroup = L.layerGroup().addTo(map)
  supplyMarkersGroup = L.layerGroup().addTo(map)
  photoMarkersGroup = L.layerGroup().addTo(map)
  stayMarkersGroup = L.layerGroup().addTo(map)
  pitfallMarkersGroup = L.layerGroup().addTo(map)
  startMarkerGroup = L.layerGroup().addTo(map)
  focusMarkerGroup = L.layerGroup().addTo(map)
  smartLabelsGroup = L.layerGroup().addTo(map)

  map.on('zoomend moveend resize', () => {
    renderSmartLabels()
  })

  rebuildAll()
  fitAllRoutes()

  setTimeout(() => {
    map?.invalidateSize()
    renderSmartLabels()
  }, 260)

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      map?.invalidateSize()
      renderSmartLabels()
    })
    resizeObserver.observe(mapEl.value)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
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
    setTimeout(renderSmartLabels, 120)
  }
)

watch(
  () => props.selectedDayNumber,
  (dayNum) => {
    if (!map) return
    drawRoutes()
    drawStays()
    if (dayNum !== null) {
      fitSelectedDay(dayNum)
    }
    setTimeout(renderSmartLabels, 120)
  }
)
</script>

<style scoped>
.hainan-map-container :deep(.leaflet-container) {
  background: #aad3df;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
}
.hainan-map-container :deep(.hainan-perm-label) {
  background: transparent;
  border: 0;
}
.hainan-map-container :deep(.hainan-label-pill) {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 9999px;
  border: 1px solid rgba(15, 23, 42, 0.16);
  box-shadow: 0 2px 7px rgba(15, 23, 42, 0.18);
  text-shadow: 0 0 2px #ffffff;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
  pointer-events: auto;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.hainan-map-container :deep(.hainan-label-pill:hover) {
  transform: translateY(-1px) scale(1.03);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.24);
}
.hainan-map-container :deep(.leaflet-popup-content-wrapper) {
  border-radius: 0.85rem;
  font-family: inherit;
  background: rgba(255, 255, 255, 0.97);
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.12);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.22);
}
.hainan-map-container :deep(.leaflet-popup-tip) {
  background: rgba(255, 255, 255, 0.97);
}
.hainan-map-container :deep(.leaflet-popup-content a) {
  color: #0284c7 !important;
}
.hainan-map-container :deep(.leaflet-control-zoom a) {
  background: rgba(255, 255, 255, 0.94);
  color: #0f172a;
  border-color: rgba(15, 23, 42, 0.12);
}
.hainan-map-container :deep(.leaflet-control-attribution) {
  font-size: 10px;
  background: rgba(255, 255, 255, 0.82);
  color: #334155;
  border-top-left-radius: 8px;
}
</style>
