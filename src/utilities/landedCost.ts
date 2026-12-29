export type ExciseTier = 'standard' | 'large' | 'highEnd' | 'luxury'

export type LandedCostSettingsValues = {
  exchangeRate: number
  exciseStandard: number
  exciseLarge: number
  exciseHighEnd: number
  exciseLuxury: number
  gstPercent: number
  customsEntryFeePgk: number
  brokeragePgk: number
  quarantinePgk: number
  wharfHandlingPgk: number
  safetyStickerPgk: number
  mvilRegistrationPgk: number
  markupPercent: number
}

// Placeholder values based on the PNG Customs example. Confirm with your broker.
export const DEFAULT_SETTINGS: LandedCostSettingsValues = {
  exchangeRate: 4.8,
  exciseStandard: 20,
  exciseLarge: 40,
  exciseHighEnd: 60,
  exciseLuxury: 110,
  gstPercent: 10,
  customsEntryFeePgk: 30,
  brokeragePgk: 1000,
  quarantinePgk: 187,
  wharfHandlingPgk: 1600,
  safetyStickerPgk: 60,
  mvilRegistrationPgk: 600,
  markupPercent: 5,
}

export type LandedCostInput = {
  fobUsd: number
  freightUsd: number
  insuranceUsd: number
  exciseTier: ExciseTier
}

const round2 = (n: number): number => Math.round(n * 100) / 100

export function calculateLandedCost(input: LandedCostInput, s: LandedCostSettingsValues) {
  const fobPgk = round2(input.fobUsd * s.exchangeRate)
  const cifUsd = round2(input.fobUsd + input.freightUsd + input.insuranceUsd)
  const cifPgk = round2(cifUsd * s.exchangeRate)

  const exciseRates: Record<ExciseTier, number> = {
    standard: s.exciseStandard,
    large: s.exciseLarge,
    highEnd: s.exciseHighEnd,
    luxury: s.exciseLuxury,
  }
  const excisePercent = exciseRates[input.exciseTier] ?? s.exciseStandard
  const excisePgk = round2((cifPgk * excisePercent) / 100)
  const gstPgk = round2(((cifPgk + excisePgk) * s.gstPercent) / 100)
  const customsEntryFeePgk = s.customsEntryFeePgk
  const customsTotalPgk = round2(excisePgk + gstPgk + customsEntryFeePgk)

  const clearanceTotalPgk = round2(s.brokeragePgk + s.quarantinePgk + s.wharfHandlingPgk)
  const subtotalPgk = round2(cifPgk + customsTotalPgk + clearanceTotalPgk)
  const serviceFeePgk = round2((subtotalPgk * s.markupPercent) / 100)
  const payUsPgk = round2(subtotalPgk + serviceFeePgk)
  // Registration and safety sticker are paid by the owner directly. No service fee is added to them.
  const ownerPaidPgk = round2(s.safetyStickerPgk + s.mvilRegistrationPgk)
  const totalPgk = round2(payUsPgk + ownerPaidPgk)

  return {
    exchangeRate: s.exchangeRate,
    fobUsd: input.fobUsd,
    fobPgk,
    freightUsd: input.freightUsd,
    insuranceUsd: input.insuranceUsd,
    cifUsd,
    cifPgk,
    excisePercent,
    excisePgk,
    gstPercent: s.gstPercent,
    gstPgk,
    customsEntryFeePgk,
    customsTotalPgk,
    brokeragePgk: s.brokeragePgk,
    quarantinePgk: s.quarantinePgk,
    wharfHandlingPgk: s.wharfHandlingPgk,
    safetyStickerPgk: s.safetyStickerPgk,
    mvilRegistrationPgk: s.mvilRegistrationPgk,
    clearanceTotalPgk,
    serviceFeePgk,
    payUsPgk,
    ownerPaidPgk,
    totalPgk,
    isEstimate: true,
  }
}
