import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { getSiteInfo } from '@/utilities/siteSettings'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Contact us | Wantok Wheels' }

const box = 'border border-border rounded-lg p-5 bg-card'

export default async function ContactPage() {
  const payload = await getPayload({ config: configPromise })
  const info = await getSiteInfo(payload)
  const wa = info.whatsapp.replace(/\D/g, '')
  const hasWa = wa.length >= 8
  const hasAny = Boolean(info.phone || hasWa || info.email || info.address || info.hours)
  const safeFb = /^https?:\/\//i.test(info.facebookUrl) ? info.facebookUrl : ''

  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Contact {info.businessName}</h1>
      <p className="text-muted-foreground mb-8">
        Questions about a car, a quote or the import process? Get in touch and we will help.
      </p>

      {!hasAny && <p>Our contact details are being added. Please check back soon.</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        {info.phone && (
          <div className={box}>
            <h2 className="font-semibold mb-1">Phone</h2>
            <a href={`tel:${info.phone.replace(/[^+\d]/g, '')}`} className="underline">
              {info.phone}
            </a>
          </div>
        )}
        {hasWa && (
          <div className={box}>
            <h2 className="font-semibold mb-1">WhatsApp</h2>
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="underline">
              Message us on WhatsApp
            </a>
          </div>
        )}
        {info.email && (
          <div className={box}>
            <h2 className="font-semibold mb-1">Email</h2>
            <a href={`mailto:${info.email}`} className="underline break-all">
              {info.email}
            </a>
          </div>
        )}
        {info.address && (
          <div className={box}>
            <h2 className="font-semibold mb-1">Address</h2>
            <p className="whitespace-pre-line">{info.address}</p>
          </div>
        )}
        {info.hours && (
          <div className={box}>
            <h2 className="font-semibold mb-1">Opening hours</h2>
            <p className="whitespace-pre-line">{info.hours}</p>
          </div>
        )}
        {safeFb && (
          <div className={box}>
            <h2 className="font-semibold mb-1">Facebook</h2>
            <a href={safeFb} target="_blank" rel="noopener noreferrer" className="underline">
              Visit our page
            </a>
          </div>
        )}
      </div>

      <p className="text-sm text-muted-foreground mt-8">
        Before you send money to anyone, read our guide on how to avoid scammers and fake used-car
        websites.
      </p>
    </div>
  )
}
