'use server'

import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import {
  SESSION_COOKIE,
  SESSION_DAYS,
  hashPassword,
  makeSessionToken,
  verifyPassword,
} from '@/utilities/customerAuth'

export type FormState = { error?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_FAILED = 5
const LOCK_MINUTES = 10

const hits = new Map<string, number[]>()
const limited = (key: string, max: number): boolean => {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 3_600_000)
  recent.push(now)
  hits.set(key, recent)
  return recent.length > max
}

const clientIp = async (): Promise<string> =>
  (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

const text = (fd: FormData, key: string): string => String(fd.get(key) ?? '').trim()

function normaliseWhatsapp(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, '')
  const plus = cleaned.startsWith('+')
  const digits = cleaned.replace(/\D/g, '')
  if (!/^\+?\d+$/.test(cleaned)) return null
  // A PNG mobile number written without the country code, for example 7006 3732
  if (!plus && /^[78]\d{7}$/.test(digits)) return '+675' + digits
  if (digits.length < 7 || digits.length > 15) return null
  return '+' + digits.replace(/^00/, '')
}

async function startSession(customer: { id: number; sessionVersion: number }) {
  const secure = (await headers()).get('x-forwarded-proto') === 'https'
  ;(await cookies()).set(SESSION_COOKIE, makeSessionToken(customer), {
    httpOnly: true,
    sameSite: 'lax',
    secure,
    path: '/',
    maxAge: SESSION_DAYS * 86400,
  })
}

type Row = {
  id: number
  passwordHash: string
  status: string
  sessionVersion: number
  failedLogins?: number | null
  lockedUntil?: string | null
}

export async function signupAction(_prev: FormState, fd: FormData): Promise<FormState> {
  if (text(fd, 'website') !== '') return { error: 'Something went wrong. Please try again.' }
  if (limited('signup:' + (await clientIp()), 5)) {
    return { error: 'Too many sign-ups from this connection. Please try again in an hour.' }
  }

  const name = text(fd, 'name')
  const email = text(fd, 'email').toLowerCase()
  const whatsapp = normaliseWhatsapp(text(fd, 'whatsapp'))
  const password = String(fd.get('password') ?? '')

  if (name.length < 2 || name.length > 80) return { error: 'Please enter your full name.' }
  if (!EMAIL.test(email) || email.length > 200) return { error: 'Please enter a valid email address.' }
  if (!whatsapp) return { error: 'Please enter a valid WhatsApp number, for example +675 7006 3732.' }
  if (password.length < 8 || password.length > 128) {
    return { error: 'Your password must be 8 to 128 characters long.' }
  }
  if (fd.get('terms') !== 'on') return { error: 'Please tick the box to accept the privacy notice.' }

  let created: { id: number; sessionVersion: number }
  try {
    const payload = await getPayload({ config: configPromise })
    const existing = await payload.find({
      collection: 'customers',
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
      pagination: false,
    })
    if (existing.docs.length > 0) {
      return { error: 'An account with that email already exists. Please log in instead.' }
    }
    const doc = (await payload.create({
      collection: 'customers',
      data: {
        name,
        email,
        whatsapp,
        status: 'active',
        passwordHash: await hashPassword(password),
        sessionVersion: 0,
        failedLogins: 0,
        termsAcceptedAt: new Date().toISOString(),
      },
    })) as unknown as { id: number; sessionVersion: number }
    created = { id: doc.id, sessionVersion: doc.sessionVersion ?? 0 }
  } catch {
    return { error: 'We could not create your account. If you already have one, please log in.' }
  }

  await startSession(created)
  redirect('/account')
}

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  if (limited('login:' + (await clientIp()), 20)) {
    return { error: 'Too many attempts from this connection. Please try again in an hour.' }
  }
  const email = text(fd, 'email').toLowerCase()
  const password = String(fd.get('password') ?? '')
  const generic = 'The email or password is not correct.'
  if (!EMAIL.test(email) || password.length === 0 || password.length > 128) return { error: generic }

  let row: Row | undefined
  let payload: Awaited<ReturnType<typeof getPayload>>
  try {
    payload = await getPayload({ config: configPromise })
    const res = await payload.find({
      collection: 'customers',
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
      pagination: false,
    })
    row = res.docs[0] as unknown as Row | undefined
  } catch {
    return { error: 'Something went wrong. Please try again.' }
  }

  if (!row) {
    await verifyPassword(password, 's1$00$00') // keep the response time similar
    return { error: generic }
  }
  if (row.lockedUntil && new Date(row.lockedUntil).getTime() > Date.now()) {
    return { error: 'Too many wrong passwords. Please try again in a few minutes.' }
  }

  const ok = await verifyPassword(password, row.passwordHash)
  if (!ok) {
    const failed = (row.failedLogins ?? 0) + 1
    try {
      await payload.update({
        collection: 'customers',
        id: row.id,
        data:
          failed >= MAX_FAILED
            ? { failedLogins: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60_000).toISOString() }
            : { failedLogins: failed },
      })
    } catch {
      // ignore
    }
    return { error: generic }
  }
  if (row.status !== 'active') {
    return { error: 'This account is not available. Please contact us.' }
  }

  try {
    await payload.update({
      collection: 'customers',
      id: row.id,
      data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date().toISOString() },
    })
  } catch {
    // ignore
  }
  await startSession({ id: row.id, sessionVersion: row.sessionVersion ?? 0 })
  redirect('/account')
}

export async function logoutAction(): Promise<void> {
  ;(await cookies()).delete(SESSION_COOKIE)
  redirect('/')
}
