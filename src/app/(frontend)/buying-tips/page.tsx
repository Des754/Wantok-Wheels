import Link from 'next/link'

export const metadata = {
  title: 'Tips for buying a used vehicle from Japan | Wantok Wheels',
  description: 'Practical checks before, during and after you buy a used Japanese vehicle for PNG.',
}

const sections: [string, string[]][] = [
  [
    'Before you start',
    [
      'Set your budget as the total landed cost, not the price in Japan. Use our calculator.',
      'Choose a model with spare parts and mechanics near you. Popular models are easier and cheaper to keep running.',
      'Think about where you will drive: sealed roads, rough roads, the coast (rust) and the fuel available near you.',
      'Confirm the age and steering rules with your customs broker or PNG Customs before you pay.',
    ],
  ],
  [
    'Read the listing carefully',
    [
      'Confirm the price type: FOB, C&F or CIF, and exactly what it includes.',
      'Check the year, mileage, engine size, transmission and chassis number.',
      'If the car comes from an auction, ask for the auction sheet. Read the grade and the notes, and ask what any repair marks mean.',
      'Compare the same model on two or three sites. A price far below the others needs a clear explanation.',
    ],
  ],
  [
    'Check the condition',
    [
      'Ask for many photos: all sides, the engine bay, under the car, the interior, the odometer and the dashboard with the engine running.',
      'Ask for a live video walk-around that shows the chassis plate.',
      'Ask whether an independent inspection is available and what it covers.',
      'Look for signs of flood damage, rust, repainted panels and mismatched paint.',
      'For hybrids, ask about the condition of the hybrid battery.',
    ],
  ],
  [
    'Check the paperwork',
    [
      'You will need the commercial invoice, the export certificate and the bill of lading.',
      'The chassis number must match on every document and on the vehicle.',
      'The name on the invoice, the bill of lading and your customs entry should match exactly.',
      'Keep copies of every document. Customs requires import records to be kept for 5 years.',
    ],
  ],
  [
    'When it arrives',
    [
      'Appoint your customs broker before the ship arrives, so the vehicle does not sit at the wharf.',
      'Budget for the registration costs: CTP insurance, the registration fee and the roadworthiness inspection.',
      'Plan a first service: oil and filters, brakes, tyres, battery and a check for leaks.',
      'Keep a service record. It helps you maintain the vehicle and sell it later.',
    ],
  ],
]

export default function BuyingTipsPage() {
  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Tips for buying a used vehicle from Japan</h1>
      <p className="text-muted-foreground mb-8">
        Practical checks before, during and after you buy, so you import a vehicle you can rely on.
      </p>
      <div className="grid gap-6">
        {sections.map(([title, points]) => (
          <section key={title} className="border border-border rounded-lg p-5 bg-card">
            <h2 className="text-xl font-semibold mb-3">{title}</h2>
            <ul className="list-disc pl-6 grid gap-2 text-sm">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm">
        Next: <Link href="/stay-safe" className="underline">how to avoid scammers and fake websites</Link>,{' '}
        <Link href="/import-guide" className="underline">the import guide</Link> and{' '}
        <Link href="/calculator" className="underline">the cost calculator</Link>.
      </p>
    </div>
  )
}
