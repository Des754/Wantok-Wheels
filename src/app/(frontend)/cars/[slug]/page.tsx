import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LABELS, getSettings, kina, landedFor, photoUrls } from '@/utilities/vehicleView'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ slug: string }> }

async function getVehicle(slug: string) {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'vehicles',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return { payload, vehicle: docs[0] }
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const { vehicle } = await getVehicle(slug)
  return { title: vehicle ? `${vehicle.title} | Wantok Wheels` : 'Car | Wantok Wheels' }
}

export default async function VehiclePage({ params }: Args) {
  const { slug } = await params
  const { payload, vehicle: v } = await getVehicle(slug)
  if (!v) notFound()

  const settings = await getSettings(payload)
  const c = landedFor(v, settings)
  const photos = photoUrls(v.photos)

  const specs: [string, string | number | null | undefined][] = [
    ['Year', v.year],
    ['Mileage', v.mileageKm ? `${v.mileageKm.toLocaleString('en-US')} km` : null],
    ['Engine size', v.engineCc ? `${v.engineCc.toLocaleString('en-US')} cc` : null],
    ['Transmission', v.transmission ? LABELS[v.transmission] : null],
    ['Fuel', v.fuel ? LABELS[v.fuel] : null],
    ['Steering', v.steering ? LABELS[v.steering] : null],
    ['Drivetrain', v.drivetrain ? LABELS[v.drivetrain] : null],
    ['Doors', v.doors],
    ['Seats', v.seats],
    ['Colour', v.color],
    ['Grade', v.grade],
    ['Model code', v.modelCode],
    ['Engine code', v.engineCode],
    ['Chassis number', v.chassisNo],
    ['Dimensions', v.dimensions],
    ['Arrives at', v.destinationPort ? LABELS[v.destinationPort] : null],
  ]

  const rows: [string, string, boolean?][] = [
    ['Vehicle price in Japan (FOB)', kina(c.fobPgk)],
    ['Shipping and insurance', kina(c.cifPgk - c.fobPgk)],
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

  return (
    <div className="container py-12">
      <Link href="/cars" className="text-sm text-muted-foreground hover:underline">
        ← All cars
      </Link>
      <h1 className="text-3xl font-bold mt-2 mb-6">{v.title}</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="grid gap-3">
          {photos.length === 0 ? (
            <div className="w-full aspect-[4/3] bg-muted flex items-center justify-center text-muted-foreground rounded-lg">
              Photos coming soon
            </div>
          ) : (
            photos.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt={`${v.title} photo ${i + 1}`} className="w-full rounded-lg" />
            ))
          )}
        </div>

        <div className="grid gap-6 content-start">
          <div className="border border-border rounded-lg p-5 bg-card">
            <p className="text-sm text-muted-foreground">Estimated drive-away price</p>
            <p className="text-4xl font-bold">{kina(c.totalPgk)}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Delivered, cleared and registered in PNG. Estimate based on an exchange rate of K
              {c.exchangeRate.toFixed(2)} per US$1.
            </p>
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
            <p className="text-xs text-muted-foreground mt-3">
              Prices are estimates. Final duty and fees are confirmed by PNG Customs and exchange
              rates at the time of clearance.
            </p>
          </div>

          <div className="border border-border rounded-lg p-5">
            <h2 className="font-semibold mb-3">Details</h2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {specs
                .filter(([, val]) => val !== null && val !== undefined && val !== '')
                .map(([label, val]) => (
                  <div key={label} className="contents">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
            </dl>
          </div>

          {v.description && <p className="whitespace-pre-line">{v.description}</p>}
        </div>
      </div>
    </div>
  )
}
