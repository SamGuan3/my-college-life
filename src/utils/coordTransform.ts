// WGS-84 to GCJ-02 (Mars coordinate) conversion for Amap (高德地图) compliance.

const PI = Math.PI
const A = 6378245.0
const EE = 0.00669342162296594323

function outOfChina(lng: number, lat: number): boolean {
  return lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271
}

function transformLat(x: number, y: number): number {
  let ret =
    -100.0 +
    2.0 * x +
    3.0 * y +
    0.2 * y * y +
    0.1 * x * y +
    0.2 * Math.sqrt(Math.abs(x))
  ret += ((20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0) / 3.0
  ret += ((20.0 * Math.sin(y * PI) + 40.0 * Math.sin((y / 3.0) * PI)) * 2.0) / 3.0
  ret += ((160.0 * Math.sin((y / 12.0) * PI) + 320 * Math.sin((y * PI) / 30.0)) * 2.0) / 3.0
  return ret
}

function transformLng(x: number, y: number): number {
  let ret =
    300.0 +
    x +
    2.0 * y +
    0.1 * x * x +
    0.1 * x * y +
    0.1 * Math.sqrt(Math.abs(x))
  ret += ((20.0 * Math.sin(6.0 * x * PI) + 20.0 * Math.sin(2.0 * x * PI)) * 2.0) / 3.0
  ret += ((20.0 * Math.sin(x * PI) + 40.0 * Math.sin((x / 3.0) * PI)) * 2.0) / 3.0
  ret += ((150.0 * Math.sin((x / 12.0) * PI) + 300.0 * Math.sin((x / 30.0) * PI)) * 2.0) / 3.0
  return ret
}

/**
 * Convert WGS-84 [lng, lat] to GCJ-02 [lng, lat].
 */
export function wgs84ToGcj02(lng: number, lat: number): [number, number] {
  if (outOfChina(lng, lat)) return [lng, lat]
  let dLat = transformLat(lng - 105.0, lat - 35.0)
  let dLng = transformLng(lng - 105.0, lat - 35.0)
  const radLat = (lat / 180.0) * PI
  let magic = Math.sin(radLat)
  magic = 1 - EE * magic * magic
  const sqrtMagic = Math.sqrt(magic)
  dLat = (dLat * 180.0) / (((A * (1 - EE)) / (magic * sqrtMagic)) * PI)
  dLng = (dLng * 180.0) / ((A / sqrtMagic) * Math.cos(radLat) * PI)
  return [Number((lng + dLng).toFixed(6)), Number((lat + dLat).toFixed(6))]
}

/**
 * Convert WGS-84 [lat, lng] tuple (Leaflet format) to GCJ-02 [lat, lng].
 */
export function wgs84LatLngToGcj02(coord: [number, number]): [number, number] {
  const [gLng, gLat] = wgs84ToGcj02(coord[1], coord[0])
  return [gLat, gLng]
}

export interface GeoPoint {
  lng: number
  lat: number
  name: string
}

/**
 * Build Amap Web URI for cycling navigation (mode=ride, GCJ-02).
 */
export function buildAmapRideUrl(from: GeoPoint, to: GeoPoint, via?: GeoPoint): string {
  const [fLng, fLat] = wgs84ToGcj02(from.lng, from.lat)
  const [tLng, tLat] = wgs84ToGcj02(to.lng, to.lat)
  const base =
    `https://uri.amap.com/navigation?from=${fLng},${fLat},${encodeURIComponent(from.name)}` +
    `&to=${tLng},${tLat},${encodeURIComponent(to.name)}` +
    `&mode=ride&callnative=1&src=guans.top`
  if (via) {
    const [vLng, vLat] = wgs84ToGcj02(via.lng, via.lat)
    return `${base}&via=${vLng},${vLat},${encodeURIComponent(via.name)}`
  }
  return base
}

/**
 * Build Amap Web URI for avoiding highways (mode=car, policy=3 不走高速).
 * Useful to inspect coastal tourist highway segments and avoid G98.
 */
export function buildAmapNoHighwayUrl(from: GeoPoint, to: GeoPoint, via?: GeoPoint): string {
  const [fLng, fLat] = wgs84ToGcj02(from.lng, from.lat)
  const [tLng, tLat] = wgs84ToGcj02(to.lng, to.lat)
  const base =
    `https://uri.amap.com/navigation?from=${fLng},${fLat},${encodeURIComponent(from.name)}` +
    `&to=${tLng},${tLat},${encodeURIComponent(to.name)}` +
    `&mode=car&policy=3&callnative=1&src=guans.top`
  if (via) {
    const [vLng, vLat] = wgs84ToGcj02(via.lng, via.lat)
    return `${base}&via=${vLng},${vLat},${encodeURIComponent(via.name)}`
  }
  return base
}

/**
 * Build Amap Web URI marker link (GCJ-02).
 */
export function buildAmapMarkerUrl(lng: number, lat: number, name: string): string {
  const [gLng, gLat] = wgs84ToGcj02(lng, lat)
  return `https://uri.amap.com/marker?position=${gLng},${gLat}&name=${encodeURIComponent(name)}&callnative=1&src=guans.top`
}

export interface ComputedTripDate {
  iso: string
  display: string
  shortDisplay: string
  weekday: string
  monthChanged: boolean
  yearChanged: boolean
}

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

/**
 * Pure local calendar date addition supporting cross-month & cross-year rollovers without UTC drift.
 */
export function addDaysToIsoDate(isoDate: string, offsetDays: number): ComputedTripDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  const baseYear = match ? Number(match[1]) : new Date().getFullYear()
  const baseMonth = match ? Number(match[2]) : new Date().getMonth() + 1
  const baseDay = match ? Number(match[3]) : new Date().getDate()

  const target = new Date(baseYear, baseMonth - 1, baseDay + offsetDays)
  const prev = offsetDays > 0 ? new Date(baseYear, baseMonth - 1, baseDay + offsetDays - 1) : target

  const y = target.getFullYear()
  const m = target.getMonth() + 1
  const d = target.getDate()
  const mm = String(m).padStart(2, '0')
  const dd = String(d).padStart(2, '0')

  const yearChanged = offsetDays > 0 && y !== prev.getFullYear()
  const monthChanged = offsetDays > 0 && (yearChanged || m !== prev.getMonth() + 1)

  return {
    iso: `${y}-${mm}-${dd}`,
    display: `${y}-${mm}-${dd}`,
    shortDisplay: `${m}/${d}`,
    weekday: WEEKDAYS[target.getDay()],
    monthChanged,
    yearChanged
  }
}

export function getTomorrowIsoDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
