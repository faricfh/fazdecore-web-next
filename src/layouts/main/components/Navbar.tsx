'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import WhatsAppButton from '@/components/public-ui/WhatsAppButton'

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/dekorasi', label: 'Dekorasi' },
  { href: '/kategori', label: 'Kategori' },
  { href: '/paket', label: 'Paket' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/testimoni', label: 'Testimoni' },
  { href: '/galeri', label: 'Galeri' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="fd-navbar">
        <Link href="/" className="fd-navbar__logo">
          Faz<span>Decore</span>
        </Link>

        <ul className="fd-navbar__links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={cn(pathname === href && 'active')}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <WhatsAppButton className="fd-btn fd-btn--nav hidden lg:inline-flex">
          Hubungi Kami
        </WhatsAppButton>

        <div
          className="fd-navbar__mobile-toggle"
          onClick={() => setMenuOpen(true)}
          aria-label="Buka menu"
        >
          <span /><span /><span />
        </div>
      </nav>

      <div className={cn('fd-mobile-menu', menuOpen && 'open')}>

        <div className="fd-mobile-menu__logo">
          Faz<span>Decore</span>
        </div>

        <button
          className="fd-mobile-menu__close"
          onClick={() => setMenuOpen(false)}
          aria-label="Tutup menu"
        >
          ✕
        </button>

        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setMenuOpen(false)}
            className={cn(pathname === href && 'active')}
          >
            {label}
          </Link>
        ))}

        <WhatsAppButton className="fd-btn fd-btn--gold mt-4">
          Hubungi Kami
        </WhatsAppButton>
      </div>
    </>
  )
}
