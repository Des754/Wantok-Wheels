import Link from 'next/link'
import { RegistrationEstimator } from '@/components/RegistrationEstimator'

export const metadata = {
  title: 'CTP insurance and registration costs | Wantok Wheels',
  description:
    'Estimate the CTP insurance and registration cost for popular vehicles in Papua New Guinea, based on MVIL quotes.',
}

export default function RegistrationPage() {
  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">CTP insurance and registration costs</h1>
      <p className="text-muted-foreground mb-8">
        These are the last costs the owner pays after the vehicle clears customs. Pick the vehicle to see
        an estimate. CTP follows MVIL&apos;s quotes and registration follows the gross vehicle weight.
      </p>
      <RegistrationEstimator />
      <p className="mt-8 text-sm">
        Planning an import? Use the <Link href="/calculator" className="underline">landed cost calculator</Link>{' '}
        and read the <Link href="/import-guide" className="underline">import guide</Link>.
      </p>
    </div>
  )
}
