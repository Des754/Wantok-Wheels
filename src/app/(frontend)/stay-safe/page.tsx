import Link from 'next/link'

export const metadata = {
  title: 'How to avoid scammers and fake used-car websites | Wantok Wheels',
  description: 'Warning signs, seller checks and safe payment steps when buying a used vehicle from Japan.',
}

const sections: [string, string[]][] = [
  [
    'Warning signs',
    [
      'The price is far below the market price for the same car.',
      'The seller pushes you to pay quickly or says other buyers are waiting.',
      'You are asked to pay into a personal account, or by crypto, gift cards or a money transfer service.',
      'The seller will not do a live video call or show the chassis plate.',
      'There is no company name, address or licence number, or only a free email address and a messaging number.',
      'The photos carry another website watermark, or the same photos appear on other sites.',
      'The website is new, copies a known company, has mismatched contact details or has reviews that look fake.',
      'Someone asks you to pay a customs or clearance fee into their personal account to release the car.',
    ],
  ],
  [
    'How to check a seller',
    [
      'Look for a company name, a physical address and a phone number, and call it.',
      'Ask for the licence number. Japanese used-vehicle dealers need a licence to trade second-hand goods, so ask to see it and check it.',
      'Check the website address carefully. Fake sites often copy a real name with one letter changed.',
      'Look up when the website was created using a WHOIS lookup. A very new site is a risk.',
      'Search the company name with the word scam, and ask for references from buyers in PNG.',
      'Make sure the bank account name on the invoice matches the company name.',
    ],
  ],
  [
    'Pay safely',
    [
      'Pay only into the bank account in the company name shown on the invoice. Confirm the details by phone, using a number you found yourself.',
      'Avoid paying the full amount up front to a seller you have not checked.',
      'Prefer bank transfers that leave a record. Keep every receipt and message.',
      'After payment, ask for the bill of lading and check the shipment with the shipping line.',
    ],
  ],
  [
    'Customs and the port',
    [
      'Only a licensed customs broker can lodge your customs entry. PNG Customs publishes a list of licensed brokers, so check your broker against it.',
      'Duty and GST are assessed by PNG Customs. Customs accepts electronic payment or EFTPOS, not cash.',
      'Never pay duties or clearance fees into a personal account.',
    ],
  ],
  [
    'If you think you have been scammed',
    [
      'Stop sending money.',
      'Contact your bank straight away and ask whether the payment can be stopped.',
      'Keep all messages, invoices, receipts and website addresses.',
      'Report it to the police.',
    ],
  ],
]

export default function StaySafePage() {
  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">How to avoid scammers and fake used-car websites</h1>
      <p className="text-muted-foreground mb-8">
        Buying from overseas means trusting a stranger with a lot of money. These checks protect you,
        whether you buy through us or anyone else.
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
        Also read <Link href="/buying-tips" className="underline">our buying tips</Link> and{' '}
        <Link href="/import-guide" className="underline">the import guide</Link>.
      </p>
    </div>
  )
}
