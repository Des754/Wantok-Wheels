import crypto from 'node:crypto'
import { cookies } from 'next/headers'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const SESSION_COOKIE = 'ww_session'
export const SESSION_DAYS = 14

const scryptAsync = (password: string, salt: Buffer, len: number): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, len, (err, key) => (err ? reject(err) : resolve(key)))
  })

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16)
  const key = await scryptAsync(password, salt, 64)
  return `s1$${salt.toString('hex')}$${key.toString('hex')}`
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [version, saltHex, keyHex] = stored.split('$')
  if (version !== 's1' || !saltHex || !keyHex) return false
  const expected = Buffer.from(keyHex, 'hex')
  const actual = await scryptAsync(password, Buffer.from(saltHex, 'hex'), expected.length)
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected)
}

const secret = (): string => {
  const s = process.env.PAYLOAD_SECRET
  if (!s) throw new Error('PAYLOAD_SECRET is not set')
  return s
}

const sign = (data: string): string =>
  crypto.createHmac('sha256', secret()).update('ww-customer-session:' + data).digest('base64url')

export function makeSessionToken(customer: { id: number | string; sessionVersion: number }): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_DAYS * 86400
  const body = `${customer.id}.${exp}.${customer.sessionVersion}`
  return `${body}.${sign(body)}`
}

function readToken(token: string): { id: number; version: number } | null {
  const parts = token.split('.')
  if (parts.length !== 4) return null
  const [id, exp, version, sig] = parts as [string, string, string, string]
  const good = Buffer.from(sign(`${id}.${exp}.${version}`))
  const given = Buffer.from(sig)
  if (good.length !== given.length || !crypto.timingSafeEqual(good, given)) return null
  if (!Number.isFinite(Number(exp)) || Number(exp) < Math.floor(Date.now() / 1000)) return null
  const n = Number(id)
  if (!Number.isInteger(n) || n <= 0) return null
  return { id: n, version: Number(version) }
}

export type CurrentCustomer = { id: number; name: string; email: string; whatsapp: string }

export async function getCurrentCustomer(): Promise<CurrentCustomer | null> {
  try {
    const token = (await cookies()).get(SESSION_COOKIE)?.value
    if (!token) return null
    const parsed = readToken(token)
    if (!parsed) return null
    const payload = await getPayload({ config: configPromise })
    const c = (await payload.findByID({ collection: 'customers', id: parsed.id, depth: 0 })) as unknown as {
      id: number
      name: string
      email: string
      whatsapp: string
      status: string
      sessionVersion: number
    } | null
    if (!c || c.status !== 'active' || c.sessionVersion !== parsed.version) return null
    return { id: c.id, name: c.name, email: c.email, whatsapp: c.whatsapp }
  } catch {
    return null
  }
}
