<template>
  <div class="space-y-4">
    <div
      class="hainan-mini-map relative z-0 isolate rounded-xl overflow-hidden border"
      :class="{ 'hainan-map-dark-tiles': isDark && !usingFallback }"
      :style="{ borderColor: 'var(--border-strong)', background: isDark ? '#071324' : '#e0f2fe' }"
    >
      <div
        ref="miniMapEl"
        class="w-full h-[260px] sm:h-[300px]"
      ></div>
      <div
        v-if="usingFallback"
        class="absolute top-2 left-2 z-[400] px-2.5 py-0.5 rounded-full text-[11px]"
        :style="{
          background: isDark ? 'rgba(9,13,24,0.82)' : 'rgba(255,255,255,0.88)',
          color: 'var(--text-muted)',
          border: '1px solid var(--border)'
        }"
      >
        离线参考坐标模式
      </div>
      <div
        v-else
        class="absolute bottom-2 left-2 z-[400] px-2 py-0.5 rounded-full text-[10px] pointer-events-none"
        :style="{
          background: isDark ? 'rgba(9,13,24,0.78)' : 'rgba(255,255,255,0.86)',
          color: 'var(--text-muted)',
          border: '1px solid var(--border)'
        }"
      >
        {{ activeMode === 'amap' ? '高德底图（GCJ-02 已对齐）' : 'Esri 路网（WGS-84 原生）' }}
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
      <div class="flex flex-wrap items-center gap-3" style="color: var(--text-muted);">
        <span class="inline-flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block bg-rose-500"></i>住宿</span>
        <span class="inline-flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block bg-amber-400"></i>餐饮</span>
        <span class="inline-flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block bg-emerald-400"></i>超市</span>
        <span class="inline-flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block bg-sky-400"></i>药店</span>
        <span class="inline-flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block bg-orange-500"></i>车店</span>
        <span class="inline-flex items-center gap-1"><i class="w-2.5 h-2.5 rounded-full inline-block bg-purple-400"></i>打卡点</span>
      </div>
      <a
        :href="amapUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-solid !py-1.5 !px-3.5 !text-xs"
      >
        高德地图查看
      </a>
    </div>

    <div v-if="hotel.nearbyPois.length > 0" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
      <div
        v-for="poi in hotel.nearbyPois"
        :key="poi.name"
        class="rounded-xl px-3 py-2 border flex items-center justify-between gap-2"
        style="background: var(--btn-glass-bg); border-color: var(--border);"
      >
        <div class="min-w-0">
          <span
            class="inline-block px-1.5 py-0.5 rounded text-[10px] mr-1.5 text-slate-900 font-medium"
            :style="{ background: poiColor(poi.type) }"
          >
            {{ poi.type }}
          </span>
          <span class="truncate" style="color: var(--text-primary);">{{ poi.name }}</span>
        </div>
        <span class="num-tabular flex-shrink-0" style="color: var(--text-muted);">{{ poi.distance }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, type Ref } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { PoiType, StayOption } from '../../data/hainanStays'
import { buildAmapMarkerUrl, wgs84LatLngToGcj02 } from '../../utils/coordTransform'

const props = defineProps<{
  hotel: StayOption
}>()

const themeContext = inject<{ isDark: Ref<boolean> }>('theme')
const isDark = themeContext?.isDark ?? ref(true)

const miniMapEl = ref<HTMLElement | null>(null)
const activeMode = ref<'amap' | 'esri'>('esri')
const usingFallback = ref(false)
let miniMap: L.Map | null = null
let currentTileLayer: L.TileLayer | null = null
let markerLayerGroup: L.LayerGroup | null = null

const toMapCoord = (lat: number, lng: number): [number, number] =>
  activeMode.value === 'amap' ? wgs84LatLngToGcj02([lat, lng]) : [lat, lng]

const poiColor = (t: PoiType) => {
  switch (t) {
    case '餐饮':
      return '#fbbf24'
    case '超市':
      return '#34d399'
    case '药店':
      return '#38bdf8'
    case '车店':
      return '#fb923c'
    default:
      return '#c084fc'
  }
}

const amapUrl = computed(() =>
  buildAmapMarkerUrl(props.hotel.lng, props.hotel.lat, props.hotel.name)
)

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const drawMarkers = () => {
  if (!miniMap || !markerLayerGroup) return
  markerLayerGroup.clearLayers()

  const hotelPos = toMapCoord(props.hotel.lat, props.hotel.lng)

  L.circle(hotelPos, {
    radius: 1000,
    color: isDark.value ? 'rgba(148,163,184,0.34)' : 'rgba(51,65,85,0.24)',
    weight: 1,
    dashArray: '4 4',
    fill: false
  }).addTo(markerLayerGroup)

  const pts: [number, number][] = [hotelPos]

  L.circleMarker(hotelPos, {
    radius: 9,
    color: '#ffffff',
    weight: 2.5,
    fillColor: '#f43f5e',
    fillOpacity: 1
  })
    .bindPopup(`<strong>${escapeHtml(props.hotel.name)}</strong><br/>${escapeHtml(props.hotel.distanceText)}`)
    .addTo(markerLayerGroup)

  props.hotel.nearbyPois.forEach((poi) => {
    const pos = toMapCoord(poi.lat, poi.lng)
    pts.push(pos)
    L.circleMarker(pos, {
      radius: 6,
      color: '#ffffff',
      weight: 1.5,
      fillColor: poiColor(poi.type),
      fillOpacity: 0.95
    })
      .bindPopup(`<strong>${escapeHtml(poi.type)} · ${escapeHtml(poi.name)}</strong><br/>距离：${escapeHtml(poi.distance)}`)
      .addTo(markerLayerGroup!)
  })

  if (pts.length > 1) {
    miniMap.fitBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 15 })
  } else {
    miniMap.setView(hotelPos, 14)
  }
}

const applyMiniTileLayer = () => {
  if (!miniMap) return
  if (currentTileLayer) {
    miniMap.removeLayer(currentTileLayer)
    currentTileLayer = null
  }
  let errCount = 0
  const isAmap = activeMode.value === 'amap'
  const tileUrl = isAmap
    ? 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}'
    : 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'

  const opts: L.TileLayerOptions = isAmap
    ? { subdomains: ['1', '2', '3', '4'], maxZoom: 18, attribution: '&copy; 高德地图' }
    : { maxZoom: 18, attribution: '&copy; Esri' }

  currentTileLayer = L.tileLayer(tileUrl, opts)
  currentTileLayer.on('tileerror', () => {
    errCount += 1
    if (errCount >= 4) {
      if (activeMode.value === 'esri') {
        activeMode.value = 'amap'
        drawMarkers()
        applyMiniTileLayer()
      } else {
        usingFallback.value = true
        if (currentTileLayer && miniMap) {
          miniMap.removeLayer(currentTileLayer)
          currentTileLayer = null
        }
      }
    }
  })
  currentTileLayer.addTo(miniMap)
}

onMounted(() => {
  if (!miniMapEl.value) return
  miniMap = L.map(miniMapEl.value, {
    center: toMapCoord(props.hotel.lat, props.hotel.lng),
    zoom: 14,
    minZoom: 10,
    maxZoom: 18,
    scrollWheelZoom: false
  })

  markerLayerGroup = L.layerGroup().addTo(miniMap)
  applyMiniTileLayer()
  drawMarkers()
  setTimeout(() => miniMap?.invalidateSize(), 180)
})

onUnmounted(() => {
  miniMap?.remove()
  miniMap = null
})
</script>

<style scoped>
.hainan-map-dark-tiles :deep(img.leaflet-tile) {
  filter: invert(92%) hue-rotate(180deg) brightness(90%) contrast(92%) saturate(85%);
}
.hainan-mini-map :deep(.leaflet-popup-content-wrapper) {
  border-radius: 0.75rem;
  font-family: inherit;
  background: var(--modal-bg);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
}
.hainan-mini-map :deep(.leaflet-popup-tip) {
  background: var(--modal-bg);
}
.hainan-mini-map :deep(.leaflet-control-attribution) {
  font-size: 10px;
  opacity: 0.72;
}
</style>
