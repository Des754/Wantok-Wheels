import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { calculateLandedCost, type ExciseTier } from '@/utilities/landedCost'
import { getRegistrationFees, getSettings, kina } from '@/utilities/vehicleView'
import { ListingAssistant } from '@/components/ListingAssistant'
import { CtpPicker } from '@/components/CtpPicker'
import {
  GVW_MAX_KG,
  GVW_MIN_KG,
  fallbackCtp,
  mvilEstimate,
  registrationFromGvw,
} from '@/utilities/mvilRegistration'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Landed cost calculator | Wantok Wheels' }

type SP = Promise<Record<string, string | string[] | undefined>>

const one = (v: string | string[] | undefined): string => (Array.isArray(v) ? v[0] : v) ?? ''
const num = (v: string): number => {
  const n = Number(v.replace(/,/g, ''))
  return Number.isFinite(n) && n > 0 ? n : 0
}

// PLACEHOLDER engine-size tiers. Confirm with your customs broker.
const tierFor = (cc: number): ExciseTier => (cc > 4000 ? 'highEnd' : cc > 3000 ? 'large' : 'standard')
// PLACEHOLDER shipping estimates. Replace with real quotes to Lae / Port Moresby.
const DEFAULT_FREIGHT_USD = 1500
const DEFAULT_INSURANCE_USD = 270

const BODY_TYPES: [string, string][] = [
  ['sedan', 'Sedan'],
  ['hatchback', 'Hatchback'],
  ['wagon', 'Wagon'],
  ['suv', 'SUV'],
  ['pickup', 'Pick-up / Ute'],
  ['van', 'Van'],
  ['truck', 'Truck'],
  ['bus', 'Bus'],
]

const field = 'border border-border rounded-md px-3 py-2 w-full bg-background'

export default async function CalculatorPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams
  const link = one(sp.link).trim()
  const type = ['fob', 'cnf', 'cif'].includes(one(sp.type)) ? one(sp.type) : 'fob'
  const body = BODY_TYPES.some(([v]) => v === one(sp.body)) ? one(sp.body) : 'sedan'
  const steer = one(sp.steer) === 'lhd' ? 'lhd' : 'rhd'
  const price = num(one(sp.price))
  const cc = num(one(sp.cc))
  const seats = num(one(sp.seats))
  const year = num(one(sp.year))
  const make = one(sp.make).trim()
  const model = one(sp.model).trim()
  const useCode = one(sp.use).trim() || 'private'
  const gvw = num(one(sp.gvw))
  const freightRaw = one(sp.freight).trim()
  const insuranceRaw = one(sp.insurance).trim()
  const freight = freightRaw ? num(freightRaw) : DEFAULT_FREIGHT_USD
  const insurance = insuranceRaw ? num(insuranceRaw) : DEFAULT_INSURANCE_USD
  const safeLink = /^https?:\/\//i.test(link) ? link : ''

  const ai = one(sp.ai) === '1'
  const missing = one(sp.missing).split(',').map((m) => m.trim()).filter(Boolean)
  const noType = !['fob', 'cnf', 'cif'].includes(one(sp.type))
  const noBody = !BODY_TYPES.some(([v]) => v === one(sp.body))
  const noSteer = one(sp.steer) !== 'rhd' && one(sp.steer) !== 'lhd'
  const flag = (miss: boolean) => (ai && miss ? ' border-amber-500 ring-1 ring-amber-500' : '')

  const gvwBand = registrationFromGvw(gvw)
  const ctpInfo =
    make === 'OTHER'
      ? fallbackCtp(body, useCode)
      : make && model
        ? mvilEstimate(make, model, useCode)
        : null
  const regInfo = gvwBand && ctpInfo ? { ctp: ctpInfo.ctp, registration: gvwBand.fee } : null

  let c: ReturnType<typeof calculateLandedCost> | null = null
  if (price > 0 && cc > 0 && regInfo && !(ai && (noType || noBody || noSteer))) {
    const payload = await getPayload({ config: configPromise })
    const settings = await getSettings(payload)
    const fees = await getRegistrationFees(payload, settings)
    const fee = fees[body] ?? { registration: settings.mvilRegistrationPgk, sticker: settings.safetyStickerPgk }
    c = calculateLandedCost(
      {
        fobUsd: price,
        freightUsd: type === 'fob' ? freight : 0,
        insuranceUsd: type === 'cif' ? 0 : insurance,
        exciseTier: tierFor(cc),
      },
      { ...settings, mvilRegistrationPgk: regInfo.ctp + regInfo.registration, safetyStickerPgk: fee.sticker },
    )
  }

  const rows: [string, string, boolean?][] = c
    ? [
        ['Quoted vehicle price', kina(c.fobPgk)],
        ['Shipping and insurance added', kina(c.cifPgk - c.fobPgk)],
        ['CIF value', kina(c.cifPgk), true],
        [`Excise duty (${c.excisePercent}%)`, kina(c.excisePgk)],
        [`GST (${c.gstPercent}%)`, kina(c.gstPgk)],
        ['Customs entry fee', kina(c.customsEntryFeePgk)],
        ['Customs broker fee', kina(c.brokeragePgk)],
        ['Quarantine', kina(c.quarantinePgk)],
        ['Wharf handling', kina(c.wharfHandlingPgk)],
        ['Our service fee', kina(c.serviceFeePgk)],
        ['Total for import and clearance', kina(c.payUsPgk), true],
        ['CTP insurance (you pay MVIL directly)', kina(regInfo?.ctp ?? 0)],
        ['Registration, by gross vehicle weight (you pay directly)', kina(regInfo?.registration ?? 0)],
        ['Safety inspection and sticker (you pay directly)', kina(c.safetyStickerPgk)],
      ]
    : []

  const tooOld = year > 0 && new Date().getFullYear() - year > 10
  const bodyLabel = BODY_TYPES.find(([v]) => v === body)?.[1] ?? body

  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Landed cost calculator</h1>
      <p className="text-muted-foreground mb-8">
        Found a car on a Japanese website? Paste its link, enter the details from the listing, and
        see every cost in kina, including customs, brokerage and the registration costs you pay at
        the end.
      </p>

      <ListingAssistant />

      {ai && (
        <div className="mb-4 rounded-md border border-border p-4 text-sm bg-card">
          <p className="font-semibold">We read the listing for you.</p>
          <p>
            Please check every figure against the seller page before you rely on it. Fields outlined
            in orange still need your input.
            {missing.length > 0 ? ` Still needed or to check: ${missing.join('; ')}.` : ''}
          </p>
        </div>
      )}

      <form method="get" className="grid gap-4 border border-border rounded-lg p-5 bg-card">
        <label className="grid gap-1 text-sm">
          Link to the car (optional)
          <input name="link" type="url" defaultValue={link} placeholder="https://" className={field} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            Price quoted by the seller
            <select
              name="type"
              required
              defaultValue={ai && noType ? '' : type}
              className={field + flag(noType)}
            >
              <option value="" disabled>
                Please choose
              </option>
              <option value="fob">FOB (car only, Japan port)</option>
              <option value="cnf">C&amp;F (car + freight to PNG)</option>
              <option value="cif">CIF (car + freight + insurance)</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            Price (US$)
            <input
              name="price"
              inputMode="decimal"
              defaultValue={price || ''}
              required
              className={field + flag(price === 0)}
            />
          </label>
          {type === 'fob' && (
            <label className="grid gap-1 text-sm">
              Freight to PNG (US$). Blank = our estimate of US${DEFAULT_FREIGHT_USD}
              <input name="freight" inputMode="decimal" defaultValue={freightRaw} className={field} />
            </label>
          )}
          {type !== 'cif' && (
            <label className="grid gap-1 text-sm">
              Insurance (US$). Blank = our estimate of US${DEFAULT_INSURANCE_USD}
              <input name="insurance" inputMode="decimal" defaultValue={insuranceRaw} className={field} />
            </label>
          )}
          <label className="grid gap-1 text-sm">
            Engine size (cc)
            <input
              name="cc"
              inputMode="numeric"
              defaultValue={cc || ''}
              required
              className={field + flag(cc === 0)}
            />
          </label>
          <label className="grid gap-1 text-sm">
            Vehicle type
            <select
              name="body"
              required
              defaultValue={ai && noBody ? '' : body}
              className={field + flag(noBody)}
            >
              <option value="" disabled>
                Please choose
              </option>
              {BODY_TYPES.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            Seats
            <input
              name="seats"
              inputMode="numeric"
              defaultValue={seats || ''}
              className={field + flag(seats === 0)}
            />
          </label>
          <label className="grid gap-1 text-sm">
            Year of manufacture or registration
            <input
              name="year"
              inputMode="numeric"
              defaultValue={year || ''}
              className={field + flag(year === 0)}
            />
          </label>
          <CtpPicker
            defaultMake={make}
            defaultModel={model}
            defaultUse={useCode}
            flagged={ai && (!make || (make !== 'OTHER' && !model))}
          />
          <label className="grid gap-1 text-sm">
            Gross vehicle weight (kg)
            <input
              name="gvw"
              type="number"
              inputMode="numeric"
              min={GVW_MIN_KG}
              max={GVW_MAX_KG}
              placeholder="For example 2810"
              defaultValue={gvw || ''}
              required
              className={field + flag(gvw === 0)}
            />
            <span className="text-xs text-muted-foreground">
              Needed to work out registration. Find it on the Japanese export certificate, the compliance
              plate or the seller&apos;s specification sheet.
            </span>
          </label>
          <label className="grid gap-1 text-sm">
            Steering
            <select
              name="steer"
              required
              defaultValue={ai && noSteer ? '' : steer}
              className={field + flag(noSteer)}
            >
              <option value="" disabled>
                Please choose
              </option>
              <option value="rhd">Right-hand drive</option>
              <option value="lhd">Left-hand drive</option>
            </select>
          </label>
        </div>
        <button type="submit" className="rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium">
          Calculate total cost
        </button>
      </form>

      {!c && price > 0 && cc > 0 && !regInfo && (
        <p className="mt-6 text-sm rounded-md border border-border p-4 bg-card">
          To finish the estimate, enter the gross vehicle weight in kg ({GVW_MIN_KG} to {GVW_MAX_KG}) and
          choose the make, model and use. They are needed to work out CTP insurance and registration. If
          your vehicle is heavier, ask the Road Traffic Authority for the registration fee.
        </p>
      )}

      {c && (
        <div className="mt-8 border border-border rounded-lg p-5 bg-card">
          <p className="text-sm text-muted-foreground">Total anticipated cost, including registration</p>
          <p className="text-4xl font-bold">{kina(c.totalPgk)}</p>
          <p className="text-sm text-muted-foreground mt-1">
            {bodyLabel}
            {seats ? `, ${seats} seats` : ''}, {cc.toLocaleString('en-US')} cc
            {year ? `, ${year}` : ''}
          </p>
          {safeLink && (
            <p className="text-sm mt-2 break-all">
              Car:{' '}
              <a href={safeLink} target="_blank" rel="noopener noreferrer" className="underline">
                {safeLink}
              </a>
            </p>
          )}
          <table className="w-full mt-4 text-sm">
            <tbody>
              {rows.map(([label, value, bold]) => (
                <tr key={label} className="border-t border-border">
                  <td className={`py-2 ${bold ? 'font-semibold' : ''}`}>{label}</td>
                  <td className={`py-2 text-right ${bold ? 'font-semibold' : ''}`}>{value}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-foreground">
                <td className="py-2 font-bold">Total anticipated cost</td>
                <td className="py-2 text-right font-bold">{kina(c.totalPgk)}</td>
              </tr>
            </tbody>
          </table>
          <p className="text-sm mt-3">
            Registration and the safety sticker are the final steps, which you complete yourself. We
            show them so there are no surprises, and we add no fee to them.
          </p>
          {gvwBand && ctpInfo && (
            <p className="text-sm mt-3">
              CTP and registration are paid by the owner. Registration is worked out from the gross
              vehicle weight ({gvw.toLocaleString('en-US')} kg: {gvwBand.label}).
              {ctpInfo.estimated
                ? ' CTP is an estimate for this type of vehicle, because the model is not in the MVIL quote list.'
                : ''}
              {!ctpInfo.estimated && ctpInfo.registration !== gvwBand.fee
                ? ` MVIL's online quote for this model and use shows registration of ${kina(ctpInfo.registration)}, so please confirm the exact amount with MVIL.`
                : ''}
            </p>
          )}
          {tooOld && (
            <p className="text-sm mt-3">
              Note: this car is more than 10 years old. Age limits may apply to imports, and we will
              confirm this before you order.
            </p>
          )}
          {steer === 'lhd' && (
            <p className="text-sm mt-3">
              Note: left-hand-drive cars may not be allowed to be registered in PNG. We will confirm
              this before you order.
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-3">
            Estimate only, at an exchange rate of K{c.exchangeRate.toFixed(2)} per US$1. Final duty
            and fees are confirmed by PNG Customs and MVIL.
          </p>
        </div>
      )}
    </div>
  )
}