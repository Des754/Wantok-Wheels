import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { BrandLogo } from '@/components/Logo/BrandLogo'

const LINKS: [string, string][] = [
  ['Cars for sale', '/cars'],
  ['Cost calculator', '/calculator'],
  ['Import guide', '/import-guide'],
  ['Buying tips', '/buying-tips'],
  ['Stay safe', '/stay-safe'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
  ['My account', '/account'],
]

export async function Footer() {
  const footerData = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto border-t border-border bg-black dark:bg-card text-white">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <Link href="/" aria-label="Wantok Wheels home">
            <BrandLogo variant="onDark" className="h-11" />
          </Link>
          <p className="mt-3 text-sm text-white/70 max-w-xs">
            Japanese used cars for Papua New Guinea, with the full cost shown in kina before you
            order.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60 mb-3">
            Explore
          </h2>
          <ul className="grid gap-2 text-sm">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60 mb-3">
            Contact us
          </h2>
          <ul className="grid gap-2 text-sm">
            <li>
              <a href="mailto:support.wantokwheels@gmail.com" className="text-white hover:underline">
                support.wantokwheels@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/67570063732"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                WhatsApp +675 7006 3732
              </a>
            </li>
            <li>
              <a href="https://www.wantokwheels.com" className="text-white hover:underline">
                www.wantokwheels.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-white/60">
          <p>&copy; {new Date().getFullYear()} Wantok Wheels. All rights reserved.</p>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
            {navItems.length > 0 && (
              <nav className="flex flex-col md:flex-row gap-4">
                {navItems.map(({ link }, i) => {
                  return <CMSLink className="text-white" key={i} {...link} />
                })}
              </nav>
            )}
            <ThemeSelector />
          </div>
        </div>
      </div>
    </footer>
  )
}
