import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Link from 'next/link'
import { getRegistrationFees, getSettings, landedFor, kina, photoUrls } from '@/utilities/vehicleView'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Cars | Wantok Wheels' }

export default async function CarsPage() {
  const payload = await getPayload({ config: configPromise })
  const settings = await getSettings(payload)
  const fees = await getRegistrationFees(payload, settings)
  const { docs } = await payload.find({
    collection: 'vehicles',
    where: { status: { not_equals: 'sold' } },
    sort: '-createdAt',
    limit: 60,
    depth: 1,
  })

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-2">Japanese used cars, delivered to PNG</h1>
      <p className="text-muted-foreground mb-8">
        Every price shown is the estimated drive-away price in kina. Freight, duty, GST, brokerage
        and the MVIL registration and safety sticker costs are all counted in the price shown.
      </p>
      {docs.length === 0 ? (
        <p>No cars listed yet. Please check back soon.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map((v) => {
            const cost = landedFor(v, settings, v.bodyType ? fees[v.bodyType] : undefined)
            const img = photoUrls(v.photos)[0]
            return (
              <Link
                key={v.id}
                href={`/cars/${v.slug}`}
                className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition"
              >
                {img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img} alt={v.title} className="w-full aspect-[4/3] object-cover" />
                ) : (
                  <div className="w-full aspect-[4/3] bg-muted flex items-center justify-center text-muted-foreground">
                    Photos coming soon
                  </div>
                )}
                <div className="p-4">
                  <h2 className="font-semibold text-lg">{v.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    {v.year}
                    {v.mileageKm ? ` · ${v.mileageKm.toLocaleString('en-US')} km` : ''}
                    {v.engineCc ? ` · ${v.engineCc.toLocaleString('en-US')} cc` : ''}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">Estimated drive-away price</p>
                  <p className="text-2xl font-bold">{kina(cost.totalPgk)}</p>
                  {v.status === 'reserved' && <p className="text-sm font-medium mt-1">Reserved</p>}
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
