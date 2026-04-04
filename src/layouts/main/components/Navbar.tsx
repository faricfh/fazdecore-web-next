'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import HubungiButton from '@/features/main/home/components/HubungiButton'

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

        <HubungiButton className="fd-btn fd-btn--nav hidden lg:inline-flex">
          Hubungi Kami
        </HubungiButton>

        <div
          className="fd-navbar__mobile-toggle"
          onClick={() => setMenuOpen(true)}
          aria-label="Buka menu"
        >
          <span /><span /><span />
        </div>
      </nav>

      <div className={cn('fd-mobile-menu', menuOpen && 'open')}>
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
          >
            {label}
          </Link>
        ))}

        <button
          className="fd-btn fd-btn--gold mt-4"
          onClick={() => setMenuOpen(false)}
        >
          Hubungi Kami
        </button>
      </div>
    </>
  )
}
