import type { Payload } from 'payload'

export type SiteInfo = {
  businessName: string
  tagline: string
  phone: string
  whatsapp: string
  email: string
  address: string
  hours: string
  facebookUrl: string
}

export async function getSiteInfo(payload: Payload): Promise<SiteInfo> {
  const g = (await payload.findGlobal({ slug: 'site-settings' })) as unknown as Record<string, unknown>
  const s = (k: string, d = ''): string => {
    const v = g[k]
    return typeof v === 'string' && v.trim() ? v.trim() : d
  }
  return {
    businessName: s('businessName', 'Wantok Wheels'),
    tagline: s('tagline', 'Japanese used cars, delivered to PNG at one clear price'),
    phone: s('phone'),
    whatsapp: s('whatsapp'),
    email: s('email'),
    address: s('address'),
    hours: s('hours'),
    facebookUrl: s('facebookUrl'),
  }
}
