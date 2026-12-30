export const metadata = {
  title: 'Privacy notice | Wantok Wheels',
  description: 'How Wantok Wheels uses the details you give us when you create an account or ask for a quote.',
}

export default function PrivacyPage() {
  return (
    <div className="container py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">Privacy notice</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: 30 December 2026</p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">What we collect</h2>
        <ul className="list-disc pl-6 grid gap-2">
          <li>Your name, email address and WhatsApp number when you create an account.</li>
          <li>
            The links, prices and vehicle details you give us when you ask for a quote, and the
            quotes we prepare for you.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">Why we collect it</h2>
        <ul className="list-disc pl-6 grid gap-2">
          <li>To prepare your quotes and show them in your account.</li>
          <li>To contact you about your quotes and your vehicle import by email or WhatsApp.</li>
          <li>
            To share the details needed for customs clearance with the licensed customs broker who
            handles your import, if you decide to go ahead.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">What we do not do</h2>
        <ul className="list-disc pl-6 grid gap-2">
          <li>We do not sell your details.</li>
          <li>We never ask you to send money by chat or through a link in a message.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-3">Your choices</h2>
        <p>
          You can ask us to correct or delete your account at any time. Email{' '}
          <a className="underline underline-offset-4" href="mailto:support.wantokwheels@gmail.com">
            support.wantokwheels@gmail.com
          </a>{' '}
          or message us on WhatsApp +675 7006 3732.
        </p>
      </section>
    </div>
  )
}
