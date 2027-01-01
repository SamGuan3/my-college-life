<template>
  <div class="space-y-4">
    <div
      class="rounded-2xl p-1.5 border"
      style="background: rgba(15, 23, 42, 0.56); border-color: rgba(255, 255, 255, 0.14); box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);"
    >
      <div
        class="hainan-mini-map relative z-0 isolate rounded-xl overflow-hidden border"
        style="border-color: rgba(255, 255, 255, 0.72); background: #aad3df;"
      >
        <div
          ref="miniMapEl"
          class="w-full h-[270px] sm:h-[310px]"
        ></div>
        <div
          v-if="usingFallback"
          class="absolute top-2 left-2 z-[400] px-2.5 py-0.5 rounded-full text-[11px] font-medium"
          style="background: rgba(255,255,255,0.92); color: #0f172a; border: 1px solid rgba(15,23,42,0.14);"
        >
          离线参考坐标模式
        </div>
        <div
          v-else
          class="absolute bottom-2 left-2 z-[400] px-2.5 py-0.5 rounded-full text-[10px] pointer-events-none font-medium"
          style="background: rgba(255,255,255,0.9); color: #0f172a; border: 1px solid rgba(15,23,42,0.12);"
        >
          {{ activeMode === 'osm' ? 'OSM 浅色底图（WGS-84）' : activeMode === 'amap' ? '高德中文底图（GCJ-02 已对齐）' : 'Esri 浅色路网（WGS-84）' }}
        </div>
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
import { computed, onMounted, onUnmounted, ref } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { PoiType, StayOption } from '../../data/hainanStays'
import { buildAmapMarkerUrl, wgs84LatLngToGcj02 } from '../../utils/coordTransform'

const props = defineProps<{
  hotel: StayOption
}>()

const miniMapEl = ref<HTMLElement | null>(null)
const activeMode = ref<'osm' | 'esri' | 'amap'>('osm')
const usingFallback = ref(false)
let miniMap: L.Map | null = null
let currentTileLayer: L.TileLayer | null = null
let markerLayerGroup: L.LayerGroup | null = null

const toMapCoord = (lat: number, lng: number): [number, number] =>
  activeMode.value === 'amap' ? wgs84LatLngToGcj02([lat, lng]) : [lat, lng]

const poiColor = (t: PoiType) => {
  switch (t) {
    case '餐饮':
      return '#f59e0b'
    case '超市':
      return '#10b981'
    case '药店':
      return '#0ea5e9'
    case '车店':
      return '#f97316'
    default:
      return '#9333ea'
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
    color: 'rgba(15,23,42,0.28)',
    weight: 1.2,
    dashArray: '4 4',
    fill: false
  }).addTo(markerLayerGroup)

  const pts: [number, number][] = [hotelPos]

  const hotelPin = L.circleMarker(hotelPos, {
    radius: 10,
    color: '#ffffff',
    weight: 3,
    fillColor: '#e11d48',
    fillOpacity: 1
  })
    .bindPopup(`<div style="color:#0f172a;font-size:12px;"><strong>${escapeHtml(props.hotel.name)}</strong><br/>${escapeHtml(props.hotel.distanceText)}</div>`)
    .addTo(markerLayerGroup)

  const shortTitle = props.hotel.name.split(/[（(]/)[0].slice(0, 14)
  L.marker(hotelPos, {
    interactive: false,
    icon: L.divIcon({
      className: 'hainan-mini-label',
      html: `<div style="display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:9999px;background:rgba(255,255,255,0.95);border:1px solid rgba(225,29,72,0.45);color:#881337;font-size:11px;font-weight:600;white-space:nowrap;box-shadow:0 2px 6px rgba(15,23,42,0.18);">${escapeHtml(shortTitle)}</div>`,
      iconSize: [0, 0],
      iconAnchor: [-12, 11]
    })
  }).addTo(markerLayerGroup)

  props.hotel.nearbyPois.forEach((poi) => {
    const pos = toMapCoord(poi.lat, poi.lng)
    pts.push(pos)
    L.circleMarker(pos, {
      radius: 7,
      color: '#ffffff',
      weight: 2,
      fillColor: poiColor(poi.type),
      fillOpacity: 1
    })
      .bindPopup(`<div style="color:#0f172a;font-size:12px;"><strong>${escapeHtml(poi.type)} · ${escapeHtml(poi.name)}</strong><br/>距离：${escapeHtml(poi.distance)}</div>`)
      .addTo(markerLayerGroup!)
  })

  if (pts.length > 1) {
    miniMap.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 15 })
  } else {
    miniMap.setView(hotelPos, 14)
  }
  void hotelPin
}

const applyMiniTileLayer = () => {
  if (!miniMap) return
  if (currentTileLayer) {
    miniMap.removeLayer(currentTileLayer)
    currentTileLayer = null
  }
  let errCount = 0
  let tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
  let opts: L.TileLayerOptions = { maxZoom: 19, attribution: '&copy; OpenStreetMap' }

  if (activeMode.value === 'amap') {
    tileUrl = 'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}'
    opts = { subdomains: ['1', '2', '3', '4'], maxZoom: 18, attribution: '&copy; 高德地图' }
  } else if (activeMode.value === 'esri') {
    tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
    opts = { maxZoom: 18, attribution: '&copy; Esri' }
  }

  currentTileLayer = L.tileLayer(tileUrl, opts)
  currentTileLayer.on('tileerror', () => {
    errCount += 1
    if (errCount >= 4) {
      if (activeMode.value === 'osm') {
        activeMode.value = 'esri'
        drawMarkers()
        applyMiniTileLayer()
      } else if (activeMode.value === 'esri') {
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
    maxZoom: 19,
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
.hainan-mini-map :deep(.leaflet-container) {
  background: #aad3df;
}
.hainan-mini-map :deep(.hainan-mini-label) {
  background: transparent;
  border: 0;
}
.hainan-mini-map :deep(.leaflet-popup-content-wrapper) {
  border-radius: 0.75rem;
  font-family: inherit;
  background: rgba(255, 255, 255, 0.97);
  color: #0f172a;
  border: 1px solid rgba(15, 23, 42, 0.14);
}
.hainan-mini-map :deep(.leaflet-popup-tip) {
  background: rgba(255, 255, 255, 0.97);
}
.hainan-mini-map :deep(.leaflet-control-attribution) {
  font-size: 10px;
  background: rgba(255, 255, 255, 0.82);
  color: #334155;
}
</style>
