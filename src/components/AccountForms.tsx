'use client'

import Link from 'next/link'
import { useActionState } from 'react'

import { loginAction, signupAction, type FormState } from '@/app/(frontend)/account/actions'

const field = 'border border-border rounded-md px-3 py-2 w-full bg-background'
const initial: FormState = {}

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial)
  return (
    <form action={action} className="grid gap-4 border border-border rounded-lg p-5 bg-card">
      <label className="grid gap-1 text-sm">
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
      </label>
      <label className="grid gap-1 text-sm">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={128}
          className={field}
        />
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium disabled:opacity-60"
      >
        {pending ? 'Logging in...' : 'Log in'}
      </button>
      <p className="text-sm text-muted-foreground">
        New here?{' '}
        <Link href="/account/signup" className="underline underline-offset-4">
          Create a free account
        </Link>
      </p>
    </form>
  )
}

export function SignupForm() {
  const [state, action, pending] = useActionState(signupAction, initial)
  return (
    <form action={action} className="grid gap-4 border border-border rounded-lg p-5 bg-card">
      <label className="grid gap-1 text-sm">
        Full name
        <input name="name" autoComplete="name" required minLength={2} maxLength={80} className={field} />
      </label>
      <label className="grid gap-1 text-sm">
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={200} className={field} />
      </label>
      <label className="grid gap-1 text-sm">
        WhatsApp number
        <input
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          required
          placeholder="+675 7006 3732"
          className={field}
        />
      </label>
      <label className="grid gap-1 text-sm">
        Password (at least 8 characters)
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={128}
          className={field}
        />
      </label>
      {/* Hidden trap for automatic sign-up programs. Real people never see or fill this in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-2 text-sm">
        <input name="terms" type="checkbox" required className="mt-1" />
        <span>
          I have read the{' '}
          <Link href="/privacy" className="underline underline-offset-4">
            privacy notice
          </Link>{' '}
          and I agree that Wantok Wheels may contact me by email and WhatsApp about my quotes.
        </span>
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium disabled:opacity-60"
      >
        {pending ? 'Creating your account...' : 'Create my free account'}
      </button>
      <p className="text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link href="/account/login" className="underline underline-offset-4">
          Log in
        </Link>
      </p>
    </form>
  )
}
