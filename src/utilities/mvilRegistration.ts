import { MVIL_QUOTES, type MvilRow } from '@/data/mvilQuotes'

export const USE_LABELS: Record<string, string> = {
  private: 'Private',
  business: 'Business',
  religious: 'Religious',
  rental: 'Rental or hire car service',
  taxi: 'Taxi or driving school',
  ambulance: 'Ambulance',
  pmv: 'PMV (public bus)',
}

const USE_ORDER = Object.keys(USE_LABELS)

const MAKE_LABELS: Record<string, string> = {
  'LAND ROVER': 'Land Rover',
  'MERCEDES-BENZ': 'Mercedes-Benz',
  JMC: 'JMC',
}

const MODEL_LABELS: Record<string, string> = {
  CRV: 'CR-V',
  'CX-9': 'CX-9',
  BT50: 'BT-50',
  DMAX: 'D-Max',
  L300: 'L300',
  RAV4: 'RAV4',
  'X-TRAIL': 'X-Trail',
  'S.PRESSO': 'S-Presso',
  'BLUE BIRD': 'Bluebird',
  'MARK II': 'Mark II',
  'MARK X': 'Mark X',
  'SANTA FE': 'Santa Fe',
  'B-CLASS': 'B-Class',
  'LAND CRUISER 5-DOOR': 'Land Cruiser 5-door',
  'LAND CRUISER 10-SEATER': 'Land Cruiser 10-seater',
  'LAND CRUISER PRADO': 'Land Cruiser Prado',
}

function title(s: string): string {
  return s.charAt(0) + s.slice(1).toLowerCase()
}

export function makeLabel(make: string): string {
  return MAKE_LABELS[make] ?? title(make)
}

export function modelLabel(model: string): string {
  return MODEL_LABELS[model] ?? title(model)
}

export function listMakes(): string[] {
  return Array.from(new Set(MVIL_QUOTES.map((r) => r[0]))).sort()
}

export function listModels(make: string): string[] {
  return Array.from(new Set(MVIL_QUOTES.filter((r) => r[0] === make).map((r) => r[1]))).sort()
}

export function listUses(make: string, model: string): string[] {
  const uses = MVIL_QUOTES.filter((r) => r[0] === make && r[1] === model).map((r) => r[2])
  return USE_ORDER.filter((u) => uses.includes(u))
}

export function findQuote(make: string, model: string, use: string): MvilRow | undefined {
  return MVIL_QUOTES.find((r) => r[0] === make && r[1] === model && r[2] === use)
}

const r2 = (n: number) => Math.round(n * 100) / 100

export type MvilEstimate = {
  basePremium: number
  insuranceLevy: number
  rtaLevy: number
  basePrice: number
  gst: number
  ctp: number
  registration: number
  total: number
  estimated?: boolean
}

// Same steps as MVIL's quote: base premium + 1% insurance levy + 5% RTA levy, then 10% GST, final CTP to the nearest 10 toea.
export function ctpFromBase(base: number) {
  const insuranceLevy = r2(base * 0.01)
  const rtaLevy = r2(base * 0.05)
  const basePrice = r2(base + insuranceLevy + rtaLevy)
  const gst = r2(basePrice * 0.1)
  const ctp = Math.round((basePrice + gst) * 10) / 10
  return { basePremium: base, insuranceLevy, rtaLevy, basePrice, gst, ctp }
}

export function mvilEstimate(make: string, model: string, use: string): MvilEstimate | null {
  const q = findQuote(make, model, use)
  if (!q) return null
  const parts = ctpFromBase(q[3])
  const registration = q[4]
  return { ...parts, registration, total: r2(parts.ctp + registration) }
}

// Base premiums by vehicle type and use, taken from MVIL quotes for similar vehicles. Used only when the model is not in the quote list.
// SUVs use the larger-vehicle premium, so the estimate errs on the high side.
const CAR = { private: 593.85, business: 532, religious: 593.85, rental: 810.3, taxi: 810.3, ambulance: 593.85, pmv: 2974.95 }
const SUV = { private: 810.3, business: 964.9, religious: 810.3, rental: 810.3, taxi: 810.3, ambulance: 593.85, pmv: 2974.95 }
const UTE = { private: 810.3, business: 964.9, religious: 964.9, rental: 810.3, taxi: 810.3, ambulance: 593.85, pmv: 2974.95 }
const BIG = { private: 964.9, business: 1212.3, pmv: 2974.95 }

const FALLBACK: Record<string, Record<string, number>> = {
  sedan: CAR,
  hatchback: CAR,
  wagon: CAR,
  suv: SUV,
  pickup: UTE,
  van: BIG,
  truck: BIG,
  bus: BIG,
}

export function fallbackCtp(body: string, use: string): MvilEstimate | null {
  const base = FALLBACK[body]?.[use]
  if (base === undefined) return null
  const parts = ctpFromBase(base)
  return { ...parts, registration: 0, total: parts.ctp, estimated: true }
}

// RTA registration fee by gross vehicle weight: Road Traffic (Fees and Charges) Regulation 2017, Schedule 1, item 8 (from 1 June 2018).
// Check with the RTA or MVIL that these amounts have not been revised.
export type GvwBand = { fee: number; label: string }

export const GVW_MIN_KG = 500
export const GVW_MAX_KG = 10000

export function registrationFromGvw(kg: number): GvwBand | null {
  if (!Number.isFinite(kg) || kg < GVW_MIN_KG || kg > GVW_MAX_KG) return null
  const t = kg / 1000
  if (t <= 1) return { fee: 345, label: 'up to 1 tonne' }
  if (t <= 2) return { fee: 460, label: 'over 1 tonne, up to 2 tonnes' }
  if (t <= 3) return { fee: 690, label: 'over 2 tonnes, up to 3 tonnes' }
  if (t <= 6) return { fee: 920, label: 'over 3 tonnes, up to 6 tonnes' }
  if (t <= 8) return { fee: 1150, label: 'over 6 tonnes, up to 8 tonnes' }
  return { fee: 1380, label: 'over 8 tonnes, up to 10 tonnes' }
}
