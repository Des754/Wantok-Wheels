'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { BrandLogo } from '@/components/Logo/BrandLogo'

interface HeaderClientProps {
  data: Header
}

const LINKS: [string, string][] = [
  ['Cars', '/cars'],
  ['Cost calculator', '/calculator'],
  ['Import guide', '/import-guide'],
  ['Buying tips', '/buying-tips'],
  ['Stay safe', '/stay-safe'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
  ['My account', '/account'],
]

export const HeaderClient: React.FC<HeaderClientProps> = () => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    setOpen(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  const linkClass = (href: string) =>
    'text-sm font-medium hover:text-primary ' +
    (pathname === href || pathname.startsWith(href + '/') ? 'text-primary underline underline-offset-8' : '')

  return (
    <header className="container relative z-20" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="py-4 flex items-center justify-between gap-6">
        <Link href="/" aria-label="Wantok Wheels home">
          <BrandLogo priority />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className={linkClass(href)}>
              {label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="lg:hidden rounded-md border border-border px-3 py-2 text-sm font-medium"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="lg:hidden absolute left-0 right-0 top-full rounded-b-lg border border-border bg-background p-4 grid gap-3 shadow-lg"
        >
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className={linkClass(href)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
