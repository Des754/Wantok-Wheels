import Link from 'next/link'
import { redirect } from 'next/navigation'

import { logoutAction } from './actions'
import { getCurrentCustomer } from '@/utilities/customerAuth'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'My account | Wantok Wheels',
  robots: { index: false, follow: false },
}

export default async function AccountPage() {
  const customer = await getCurrentCustomer()
  if (!customer) redirect('/account/login')

  return (
    <div className="container py-12 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {customer.name}</h1>
          <p className="text-sm text-muted-foreground">
            {customer.email} &middot; WhatsApp {customer.whatsapp}
          </p>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="rounded-md border border-border px-4 py-2 text-sm font-medium">
            Log out
          </button>
        </form>
      </div>

      <section className="border border-border rounded-lg p-5 bg-card mb-6">
        <h2 className="text-xl font-semibold mb-2">Your quotes</h2>
        <p className="text-sm text-muted-foreground">
          Quotes you request will appear here, with every cost in kina.
        </p>
      </section>

      <section className="border border-border rounded-lg p-5 bg-card">
        <h2 className="text-xl font-semibold mb-2">Find a car</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Browse the cars we have picked for the PNG market.
        </p>
        <Link
          href="/cars"
          className="inline-block rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium"
        >
          Browse cars
        </Link>
      </section>
    </div>
  )
}
