import Link from 'next/link'

export const metadata = {
  title: 'How to import a used vehicle into PNG | Wantok Wheels',
  description:
    'Plain-English guide to customs brokers, duty, GST, deadlines and penalties when importing a used vehicle into Papua New Guinea.',
}

const steps: [string, string][] = [
  [
    'Before you buy',
    'Check that the model is not a prohibited import, and confirm the age and steering rules with your broker or PNG Customs. Get your Tax Identification Number (TIN). It goes on your customs entry.',
  ],
  [
    'Appoint a licensed customs broker',
    'You authorise the broker in writing on Customs Form G26. The broker is the person who lodges your declaration.',
  ],
  [
    'Buy and ship the vehicle',
    'You receive the commercial invoice, the bill of lading, the packing list and the export documents from Japan. The name on the invoice, the bill of lading and your TIN records should match exactly.',
  ],
  [
    'Your broker lodges the declaration',
    'The entry (Customs Form 15) goes through the ASYCUDA World system. It can be lodged up to 5 working days before the ship arrives, and no later than 5 working days after arrival.',
  ],
  [
    'Customs checks and assesses',
    'Customs confirms the vehicle description, value and tariff code, and may inspect it. You then receive a Notice of Assessment showing the duty, excise and GST to pay.',
  ],
  [
    'Pay duties and taxes',
    'Payment is due within 5 clear working days. Customs accepts electronic payment or EFTPOS only, not cash.',
  ],
  [
    'Quarantine and release from the wharf',
    'The vehicle must pass quarantine inspection and clearance, and wharf handling charges are paid before it is released.',
  ],
  [
    'Safety inspection',
    'A certificate of roadworthiness is required when you apply for registration, and it must be issued within 30 days before the application.',
  ],
  [
    'CTP insurance and registration',
    'You buy compulsory third-party insurance from MVIL and register the vehicle through MVIL or your provincial or NCD office. These are the final steps, and the owner completes them.',
  ],
]

const penalties: [string, string][] = [
  [
    'Wrong or false declaration (for example, a value that is too low)',
    'The goods can be seized and the person responsible can be prosecuted. You remain responsible for the accuracy of the declaration even though a broker lodges it.',
  ],
  [
    'Paying duty and GST late',
    'Payment is due within 5 clear working days. After that, interest of 8% per 5-day period is added, plus an administrative penalty.',
  ],
  [
    'Leaving the vehicle uncleared at the Customs wharf for more than 30 days',
    'The vehicle is forfeited to the State, and you lose both the car and the money you have paid.',
  ],
  [
    'Seized goods',
    'You have 30 calendar days to pay a security bond to claim them or start court proceedings. After that, Customs can sell them at auction.',
  ],
  [
    'Delays at the wharf',
    'Storage and handling charges may build up while a vehicle waits for clearance. Contact your broker before the ship arrives.',
  ],
]

const mistakes: [string, string][] = [
  [
    'Buying first and looking for a broker after the ship has already sailed.',
    'Joe paid a seller in Japan on a Monday and only phoned a broker once the ship was at sea. The broker found a document missing, and the car sat at the wharf while Joe chased it. A call to a broker before paying would have caught it.',
  ],
  [
    'Names that do not match across the invoice, the bill of lading and your TIN.',
    'The invoice said Mary K. Tau, the bill of lading said Mary Tau, and her TIN record said Marie Kila Tau. Clearance stalled until the three matched, and she paid wharf charges while the papers were reissued.',
  ],
  [
    'Under-declaring the value to try to reduce duty.',
    'A buyer asked his seller to write a lower price on the invoice to save on duty. The declaration was wrong, the goods were at risk of being seized, and he was the one responsible for it, not the seller or the broker. He saved nothing and risked losing the car.',
  ],
  [
    'Forgetting that registration, insurance and inspection come after clearance.',
    'Peter spent all his money on duty and clearance. When the car was released he had nothing left for CTP insurance, registration and the safety inspection, so it sat in his yard unregistered for a month because he could not legally drive it.',
  ],
  [
    'Leaving the vehicle at the wharf, where charges build up and the 30-day deadline runs.',
    'Ruth was told her car was ready for collection but she waited for her next payday. Wharf charges grew every day and the 30-day deadline came closer. She had to scramble to clear it in time, because a vehicle left uncleared for more than 30 days is forfeited to the State.',
  ],
]

export default function ImportGuidePage() {
  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">How to import a used vehicle into PNG</h1>
      <p className="text-muted-foreground mb-8">
        A plain-English guide for every buyer, so you know each step, each cost and each deadline
        before you order.
      </p>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Can I do the customs brokerage myself?</h2>
        <p className="mb-3">
          <strong>In practice, no.</strong> You can do almost everything else yourself, but the
          customs declaration has to go through a licensed customs broker.
        </p>
        <ul className="list-disc pl-6 grid gap-2">
          <li>
            By law, the owner is responsible for declaring imported goods correctly. For vehicles,
            PNG Customs says a licensed Customs Broker, whom you authorise on Form G26, lodges the
            entry.
          </li>
          <li>
            PNG Customs has said it deals only with authorised agents in its offices, and its
            service charter says you must use a licensed broker to prepare import entries.
          </li>
          <li>
            Customs clearance runs through the ASYCUDA World system. Licensed brokers have access
            to it and have been trained and examined on tariffs and customs law.
          </li>
          <li>
            The broker also coordinates with Customs and Quarantine, and checks the tariff code
            that sets your duty rate.
          </li>
        </ul>
        <p className="mt-3">
          <strong>What you can do yourself:</strong> choose and instruct your broker, supply your
          TIN and documents, check the figures, pay the assessed duty and GST, and complete the
          inspection, insurance and registration steps.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          You are still responsible for what is declared on your behalf, so give your broker true
          and complete information.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">The process, step by step</h2>
        <ol className="grid gap-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-4 border border-border rounded-lg p-4 bg-card">
              <span className="shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Taxes and duties, and who sets them</h2>
        <ul className="list-disc pl-6 grid gap-2">
          <li>
            <strong>CIF value:</strong> the price of the car plus freight and insurance, converted
            to kina.
          </li>
          <li>
            <strong>Import excise duty:</strong> a percentage of the CIF value that depends on the
            vehicle category. PNG Customs sets the rate through the tariff code, not your broker
            and not us.
          </li>
          <li>
            <strong>GST (10%):</strong> charged on the CIF value plus the excise duty.
          </li>
          <li>
            <strong>Customs entry fee:</strong> a fixed fee per declaration.
          </li>
          <li>
            <strong>Broker, quarantine and wharf charges:</strong> separate fees paid to the
            service providers.
          </li>
        </ul>
        <p className="mt-3">
          The exchange rate used at the time of clearance can change the final kina amount, so our
          figures are estimates.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Deadlines and penalties to know about</h2>
        <div className="grid gap-3">
          {penalties.map(([title, text]) => (
            <div key={title} className="border border-border rounded-lg p-4">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          The pages we reviewed do not publish fine amounts, so we have not listed any. Ask your
          broker or PNG Customs for the current penalty figures.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Costs at the end: registration and the safety sticker</h2>
        <p>
          Registration, compulsory third-party insurance and the roadworthiness inspection are the
          final steps, and the owner completes them. Our calculator shows these costs so there are
          no surprises, but we do not charge a fee on them.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-3">Five mistakes that cost buyers money</h2>
        <ol className="grid gap-4">
          {mistakes.map(([title, story], i) => (
            <li key={title} className="flex gap-4 border border-border rounded-lg p-4 bg-card">
              <span className="shrink-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  <span className="font-medium text-foreground">Example: </span>
                  {story}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-muted-foreground">
          These stories are illustrative examples with invented names. They are not real customers.
        </p>
      </section>

      <div className="border border-border rounded-lg p-5 bg-card">
        <p className="font-semibold mb-2">Ready to work out your total cost?</p>
        <Link
          href="/calculator"
          className="inline-block rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium"
        >
          Open the cost calculator
        </Link>
      </div>

      <p className="text-xs text-muted-foreground mt-8">
        This guide is general information based on published PNG Customs Service material. It is not
        legal advice. Rules and fees change, so confirm current requirements with a licensed
        customs broker or the PNG Customs Service before you buy.
      </p>
    </div>
  )
}
