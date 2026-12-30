import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Japanese used cars for Papua New Guinea | Wantok Wheels',
  description:
    'Find Japanese used cars for PNG and see the full cost in kina before you order: customs, GST, brokerage, registration and insurance.',
}

const steps: [string, string][] = [
  [
    'Choose a car',
    'Browse our cars, or paste the link to any Japanese used car listing into our calculator.',
  ],
  [
    'See the full cost',
    'We show duty, GST, customs, brokerage, wharf, registration and insurance in kina, so you know the total before you order.',
  ],
  [
    'Buy and ship',
    'Your licensed customs broker handles the paperwork while the car is shipped to Lae or Port Moresby.',
  ],
  [
    'Clear and drive',
    'After clearance, you complete the safety inspection, CTP insurance and registration, then collect your car.',
  ],
]

const reasons: [string, string][] = [
  [
    'The full cost, up front',
    'Most buyers only see the car price. We show every cost from the Japanese port to your registration, so there are no surprises at the wharf.',
  ],
  [
    'Plain-English guidance',
    'Our import guide explains each step, deadline and penalty in simple words, and our FAQ answers the questions buyers ask most.',
  ],
  [
    'Help to avoid scams',
    'Fake car websites cost PNG buyers a lot of money. Learn the warning signs before you pay anyone.',
  ],
]

export default function HomePage() {
  return (
    <>
      <section className="bg-[#012850] text-white">
        <div className="container py-16 md:py-24 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#fc9905] mb-3">
            Wantok Wheels
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
            Japanese used cars for Papua New Guinea, with the full cost shown in kina.
          </h1>
          <p className="mt-5 text-lg text-white/80 max-w-2xl">
            Know your total price before you order: car, shipping, customs, GST, brokerage,
            registration and insurance.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/cars"
              className="rounded-md bg-[#fc9905] text-black px-5 py-3 font-semibold hover:opacity-90"
            >
              Browse cars
            </Link>
            <Link
              href="/calculator"
              className="rounded-md border border-white/60 text-white px-5 py-3 font-semibold hover:bg-white/10"
            >
              Work out my total cost
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-14 max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-2">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-4 border border-border rounded-lg p-5 bg-card">
              <span className="shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm">
          <Link href="/import-guide" className="underline underline-offset-4">
            Read the full import guide
          </Link>
        </p>
      </section>

      <section className="border-t border-border bg-card">
        <div className="container py-14 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Why buyers use Wantok Wheels</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {reasons.map(([title, text]) => (
              <li key={title} className="border border-border rounded-lg p-5 bg-background">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">
            <Link href="/stay-safe" className="underline underline-offset-4">
              How to stay safe when buying a car from overseas
            </Link>
          </p>
        </div>
      </section>

      <section className="container py-14 max-w-5xl">
        <div className="border border-border rounded-lg p-6 md:p-8 bg-card flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Have a question? Talk to us.</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Message us on WhatsApp +675 7006 3732 or email support.wantokwheels@gmail.com.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/67570063732"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-primary text-primary-foreground px-5 py-3 font-semibold"
            >
              WhatsApp us
            </a>
            <Link href="/faq" className="rounded-md border border-border px-5 py-3 font-semibold">
              Read the FAQ
            </Link>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Costs shown on this site are estimates. Duty rates, fees and exchange rates change, so
          confirm current figures with a licensed customs broker before you buy.
        </p>
      </section>
    </>
  )
}
