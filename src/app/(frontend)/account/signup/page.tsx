import { redirect } from 'next/navigation'

import { SignupForm } from '@/components/AccountForms'
import { getCurrentCustomer } from '@/utilities/customerAuth'

export const dynamic = 'force-dynamic'
export const metadata = {
  title: 'Create your account | Wantok Wheels',
  robots: { index: false, follow: false },
}

export default async function SignupPage() {
  if (await getCurrentCustomer()) redirect('/account')
  return (
    <div className="container py-12 max-w-md">
      <h1 className="text-3xl font-bold mb-2">Create your free account</h1>
      <p className="text-muted-foreground mb-6">
        With an account you can see Wantok Wheels landed prices and request a quote for any car you
        find, with every cost in kina.
      </p>
      <SignupForm />
    </div>
  )
}
