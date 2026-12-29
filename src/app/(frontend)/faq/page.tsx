import Link from 'next/link'

export const metadata = {
  title: 'Frequently asked questions | Wantok Wheels',
  description: 'Answers about landed costs, customs, registration and importing a used vehicle into Papua New Guinea.',
}

const faqs: [string, string][] = [
  [
    'What does the landed cost include?',
    'It adds up the vehicle price in Japan, freight and insurance, import excise duty, GST, the customs entry fee, broker, quarantine and wharf charges, and our service fee. It also shows the registration costs you pay at the end: CTP insurance, the registration fee and the roadworthiness inspection.',
  ],
  [
    'Is the price final?',
    'The figures are estimates. Duty and fees are confirmed by PNG Customs when your vehicle is assessed, and the exchange rate at clearance can change the kina amount. We update our rates and flag anything that is still being confirmed.',
  ],
  [
    'Why are registration costs shown if you do not register the vehicle?',
    'Registration, CTP insurance and the roadworthiness inspection are the final steps and the owner completes them. We show them so your budget is complete and there are no surprises. We add no fee to them.',
  ],
  [
    'Can I clear the vehicle through customs myself?',
    'In practice, no. Customs entries are lodged by a licensed customs broker whom you authorise. You can do everything else yourself. Read our import guide for the full explanation and the penalties for late payment and uncleared vehicles.',
  ],
  [
    'What happens if I leave the vehicle at the wharf?',
    'A vehicle left uncleared at a Customs wharf for more than 30 days is forfeited to the State. Late duty payments also attract interest and a penalty. Appoint your broker before the ship arrives.',
  ],
  [
    'Can I use the calculator for a car I found on another website?',
    'Yes. Paste the link or the listing text, or upload a screenshot or PDF, and our reader fills in the details. You fill in anything it cannot find and check every figure against the seller page.',
  ],
  [
    'Which vehicles can be imported?',
    'Right-hand-drive vehicles are the norm in PNG. Age limits and other rules can apply, so confirm them with a customs broker or PNG Customs before you buy. We flag older vehicles in the calculator.',
  ],
  [
    'How long does delivery take?',
    'It depends on the shipping schedule, the port and clearance time. We give an estimate with your quote, and your broker can confirm timing once the vessel is booked.',
  ],
  [
    'How do I know a Japanese used-car website is real?',
    'Check the company details, the licence, the bank account name and the domain, and never pay a personal account. Our Stay safe guide lists the warning signs and the checks to make.',
  ],
  [
    'How do I contact you?',
    'Use the Contact page for our phone, WhatsApp and email details.',
  ],
]

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return (
    <div className="container py-12 max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-3xl font-bold mb-2">Frequently asked questions</h1>
      <p className="text-muted-foreground mb-8">
        Plain answers about landed costs, customs, registration and importing a used vehicle into PNG.
      </p>
      <div className="grid gap-3">
        {faqs.map(([q, a]) => (
          <details key={q} className="border border-border rounded-lg p-4 bg-card">
            <summary className="font-semibold cursor-pointer">{q}</summary>
            <p className="mt-2 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-sm">
        More help: <Link href="/import-guide" className="underline">Import guide</Link>,{' '}
        <Link href="/calculator" className="underline">Cost calculator</Link>,{' '}
        <Link href="/stay-safe" className="underline">Stay safe</Link> and{' '}
        <Link href="/contact" className="underline">Contact us</Link>.
      </p>
    </div>
  )
}
