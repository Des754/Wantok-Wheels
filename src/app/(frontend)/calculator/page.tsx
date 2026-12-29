import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { calculateLandedCost, type ExciseTier } from '@/utilities/landedCost'
import { getSettings, kina } from '@/utilities/vehicleView'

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

const field = 'border border-border rounded-md px-3 py-2 w-full bg-background'

export default async function CalculatorPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams
  const link = one(sp.link).trim()
  const type = ['fob', 'cnf', 'cif'].includes(one(sp.type)) ? one(sp.type) : 'fob'
  const price = num(one(sp.price))
  const cc = num(one(sp.cc))
  const year = num(one(sp.year))
  const freightRaw = one(sp.freight)
  const freight = freightRaw ? num(freightRaw) : DEFAULT_FREIGHT_USD
  const safeLink = /^https?:\/\//i.test(link) ? link : ''

  let c: ReturnType<typeof calculateLandedCost> | null = null
  if (price > 0 && cc > 0) {
    const payload = await getPayload({ config: configPromise })
    const settings = await getSettings(payload)
    c = calculateLandedCost(
      {
        fobUsd: price,
        freightUsd: type === 'fob' ? freight : 0,
        insuranceUsd: type === 'cif' ? 0 : DEFAULT_INSURANCE_USD,
        exciseTier: tierFor(cc),
      },
      settings,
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
        ['Safety inspection and sticker', kina(c.safetyStickerPgk)],
        ['MVIL registration', kina(c.mvilRegistrationPgk)],
        ['Our service fee', kina(c.serviceFeePgk)],
      ]
    : []

  const tooOld = year > 0 && new Date().getFullYear() - year > 10

  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Landed cost calculator</h1>
      <p className="text-muted-foreground mb-8">
        Found a car on a Japanese website? Paste its link, enter the price and engine size, and see
        the full drive-away price in kina, including customs, brokerage and MVIL registration.
      </p>

      <form method="get" className="grid gap-4 border border-border rounded-lg p-5 bg-card">
        <label className="grid gap-1 text-sm">
          Link to the car (optional)
          <input name="link" type="url" defaultValue={link} placeholder="https://" className={field} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            Price quoted by the seller
            <select name="type" defaultValue={type} className={field}>
              <option value="fob">FOB (car only, Japan port)</option>
              <option value="cnf">C&amp;F (car + freight to PNG)</option>
              <option value="cif">CIF (car + freight + insurance)</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            Price (US$)
            <input name="price" inputMode="decimal" defaultValue={price || ''} required className={field} />
          </label>
          <label className="grid gap-1 text-sm">
            Engine size (cc)
            <input name="cc" inputMode="numeric" defaultValue={cc || ''} required className={field} />
          </label>
          <label className="grid gap-1 text-sm">
            Year of manufacture or registration
            <input name="year" inputMode="numeric" defaultValue={year || ''} className={field} />
          </label>
          {type === 'fob' && (
            <label className="grid gap-1 text-sm sm:col-span-2">
              Freight to PNG (US$). Leave blank to use our estimate of US${DEFAULT_FREIGHT_USD}
              <input name="freight" inputMode="decimal" defaultValue={freightRaw} className={field} />
            </label>
          )}
        </div>
        <button type="submit" className="rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium">
          Calculate drive-away price
        </button>
      </form>

      {c && (
        <div className="mt-8 border border-border rounded-lg p-5 bg-card">
          <p className="text-sm text-muted-foreground">Estimated drive-away price</p>
          <p className="text-4xl font-bold">{kina(c.totalPgk)}</p>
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
                <td className="py-2 font-bold">Total drive-away price</td>
                <td className="py-2 text-right font-bold">{kina(c.totalPgk)}</td>
              </tr>
            </tbody>
          </table>
          {tooOld && (
            <p className="text-sm mt-3">
              Note: this car is more than 10 years old. Age limits may apply to imports, and we will
              confirm this before you order.
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-3">
            Estimate only, at an exchange rate of K{c.exchangeRate.toFixed(2)} per US$1. Final duty
            and fees are confirmed by PNG Customs at clearance.
          </p>
        </div>
      )}
    </div>
  )
}
