import type { Payload } from 'payload'
import {
  DEFAULT_SETTINGS,
  calculateLandedCost,
  type ExciseTier,
  type LandedCostSettingsValues,
} from './landedCost'

export const kina = (n: number): string => 'K' + Math.round(n).toLocaleString('en-US')

export async function getSettings(payload: Payload): Promise<LandedCostSettingsValues> {
  const g = (await payload.findGlobal({ slug: 'landed-cost-settings' })) as unknown as Record<string, unknown>
  const out: Record<string, number> = { ...DEFAULT_SETTINGS }
  for (const k of Object.keys(DEFAULT_SETTINGS)) {
    const v = g[k]
    if (typeof v === 'number' && Number.isFinite(v)) out[k] = v
  }
  return out as unknown as LandedCostSettingsValues
}

type VehicleCostFields = {
  fobUsd: number
  freightUsd: number
  insuranceUsd?: number | null
  exciseTier?: string | null
}

export function landedFor(
  v: VehicleCostFields,
  s: LandedCostSettingsValues,
  fee?: { registration: number; sticker: number },
) {
  const used = fee ? { ...s, mvilRegistrationPgk: fee.registration, safetyStickerPgk: fee.sticker } : s
  return calculateLandedCost(
    {
      fobUsd: v.fobUsd,
      freightUsd: v.freightUsd,
      insuranceUsd: v.insuranceUsd ?? 0,
      exciseTier: ((v.exciseTier as ExciseTier) || 'standard') as ExciseTier,
    },
    used,
  )
}

export function photoUrls(photos: { image?: unknown }[] | null | undefined): string[] {
  return (photos ?? [])
    .map((p) => {
      const i = p.image as { url?: string | null } | number | null | undefined
      return i && typeof i === 'object' && i.url ? i.url : null
    })
    .filter((u): u is string => Boolean(u))
}

export const LABELS: Record<string, string> = {
  rhd: 'Right-hand drive',
  lhd: 'Left-hand drive',
  automatic: 'Automatic',
  manual: 'Manual',
  cvt: 'CVT',
  petrol: 'Petrol',
  diesel: 'Diesel',
  hybrid: 'Hybrid',
  electric: 'Electric',
  '2wd': '2WD',
  '4wd': '4WD',
  'port-moresby': 'Port Moresby',
  lae: 'Lae',
  other: 'Other',
}

export type RegFee = { registration: number; sticker: number }

export async function getRegistrationFees(
  payload: Payload,
  fallback: LandedCostSettingsValues,
): Promise<Record<string, RegFee>> {
  const g = (await payload.findGlobal({ slug: 'landed-cost-settings' })) as unknown as {
    registrationFees?: { vehicleType?: string; mvilRegistrationPgk?: number; safetyStickerPgk?: number }[]
  }
  const out: Record<string, RegFee> = {}
  for (const r of g.registrationFees ?? []) {
    if (r.vehicleType) {
      out[r.vehicleType] = {
        registration: r.mvilRegistrationPgk ?? fallback.mvilRegistrationPgk,
        sticker: r.safetyStickerPgk ?? fallback.safetyStickerPgk,
      }
    }
  }
  return out
}
