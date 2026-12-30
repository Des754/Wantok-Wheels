import { redirect } from 'next/navigation'

import { LoginForm } from '@/components/AccountForms'
import { getCurrentCustomer } from '@/utilities/customerAuth'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'Log in | Wantok Wheels',
  robots: { index: false, follow: false },
}

export default async function LoginPage() {
  if (await getCurrentCustomer()) redirect('/account')
  return (
    <div className="container py-12 max-w-md">
      <h1 className="text-3xl font-bold mb-2">Log in</h1>
      <p className="text-muted-foreground mb-6">Log in to see your quotes and prices.</p>
      <LoginForm />
    </div>
  )
}
