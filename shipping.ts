export type City = {
  code: string
  city: string
  country: string
  /** Koordinat kasar untuk perhitungan jarak great-circle */
  lat: number
  lon: number
}

export const CITIES: City[] = [
  { code: 'CGK', city: 'Jakarta', country: 'Indonesia', lat: -6.2, lon: 106.8 },
  { code: 'SUB', city: 'Surabaya', country: 'Indonesia', lat: -7.25, lon: 112.75 },
  { code: 'DPS', city: 'Denpasar', country: 'Indonesia', lat: -8.65, lon: 115.22 },
  { code: 'SIN', city: 'Singapura', country: 'Singapura', lat: 1.35, lon: 103.82 },
  { code: 'KUL', city: 'Kuala Lumpur', country: 'Malaysia', lat: 3.14, lon: 101.69 },
  { code: 'HKG', city: 'Hong Kong', country: 'Hong Kong', lat: 22.3, lon: 114.17 },
  { code: 'NRT', city: 'Tokyo', country: 'Jepang', lat: 35.68, lon: 139.69 },
  { code: 'ICN', city: 'Seoul', country: 'Korea Selatan', lat: 37.57, lon: 126.98 },
  { code: 'DXB', city: 'Dubai', country: 'UEA', lat: 25.2, lon: 55.27 },
  { code: 'JED', city: 'Jeddah', country: 'Arab Saudi', lat: 21.49, lon: 39.19 },
  { code: 'IST', city: 'Istanbul', country: 'Turki', lat: 41.01, lon: 28.98 },
  { code: 'AMS', city: 'Amsterdam', country: 'Belanda', lat: 52.37, lon: 4.9 },
  { code: 'LHR', city: 'London', country: 'Inggris', lat: 51.51, lon: -0.13 },
  { code: 'JFK', city: 'New York', country: 'Amerika Serikat', lat: 40.71, lon: -74.01 },
  { code: 'SYD', city: 'Sydney', country: 'Australia', lat: -33.87, lon: 151.21 },
]

export type ServiceId = 'ekonomi' | 'reguler' | 'ekspres'

export type Service = {
  id: ServiceId
  name: string
  eta: string
  multiplier: number
  note: string
}

export const SERVICES: Service[] = [
  {
    id: 'ekonomi',
    name: 'Ekonomi',
    eta: '7 - 12 hari',
    multiplier: 1,
    note: 'Menunggu traveler dengan rute paling murah',
  },
  {
    id: 'reguler',
    name: 'Reguler',
    eta: '4 - 6 hari',
    multiplier: 1.35,
    note: 'Matching prioritas menengah, paling seimbang',
  },
  {
    id: 'ekspres',
    name: 'Ekspres',
    eta: '1 - 3 hari',
    multiplier: 1.85,
    note: 'Traveler prioritas, penerbangan terdekat',
  },
]

export type CategoryId = 'dokumen' | 'elektronik' | 'fashion' | 'makanan' | 'lainnya'

export const CATEGORIES: { id: CategoryId; name: string; surcharge: number }[] = [
  { id: 'dokumen', name: 'Dokumen', surcharge: 0 },
  { id: 'elektronik', name: 'Elektronik', surcharge: 0.12 },
  { id: 'fashion', name: 'Fashion', surcharge: 0.04 },
  { id: 'makanan', name: 'Makanan Kering', surcharge: 0.08 },
  { id: 'lainnya', name: 'Lainnya', surcharge: 0.06 },
]

/** Jarak great-circle dalam kilometer */
export function distanceKm(a: City, b: City) {
  const toRad = (v: number) => (v * Math.PI) / 180
  const R = 6371
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2
  return Math.round(2 * R * Math.asin(Math.sqrt(h)))
}

export type QuoteInput = {
  origin: City
  destination: City
  weightKg: number
  service: Service
  categorySurcharge: number
  insured: boolean
  declaredValue: number
}

export type Quote = {
  distance: number
  baseFare: number
  weightFare: number
  categoryFee: number
  insuranceFee: number
  platformFee: number
  travelerPayout: number
  total: number
  etaLabel: string
  savings: number
  co2Saved: number
}

const BASE_PER_KM = 1.9
const RATE_PER_KG_KM = 0.42
const MIN_BASE = 25_000

function roundTo(value: number, step = 500) {
  return Math.round(value / step) * step
}

export function calculateQuote(input: QuoteInput): Quote {
  const distance = distanceKm(input.origin, input.destination)

  const baseFare = roundTo(Math.max(MIN_BASE, distance * BASE_PER_KM) * input.service.multiplier)
  const weightFare = roundTo(distance * RATE_PER_KG_KM * input.weightKg * input.service.multiplier)
  const categoryFee = roundTo((baseFare + weightFare) * input.categorySurcharge)
  const insuranceFee = input.insured ? roundTo(input.declaredValue * 0.015) : 0

  const subtotal = baseFare + weightFare + categoryFee + insuranceFee
  const platformFee = 0
  const total = subtotal + platformFee
  const travelerPayout = roundTo(subtotal * 0.82)

  return {
    distance,
    baseFare,
    weightFare,
    categoryFee,
    insuranceFee,
    platformFee,
    travelerPayout,
    total,
    etaLabel: input.service.eta,
    savings: roundTo(total * 0.38),
    co2Saved: Math.round(distance * input.weightKg * 0.00021 * 100) / 100,
  }
}

export const rupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
