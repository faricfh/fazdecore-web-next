"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import useScrollPosition from "@/hooks/useScrollPosition";
import useMenuToggle from "@/hooks/useMenuToggle";
import HubungiButton from "@/features/main/shared/components/HubungiButton";
import NavLinks from "./NavLinks";

export default function Header() {
  const isScrolled = useScrollPosition(24);
  const { isMenuOpen, toggleMenu, closeMenu } = useMenuToggle(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled ? "header-scrolled backdrop-blur" : "header-default"
      }`}
    >
      <nav className="container-section py-3">
        <div className="flex flex-wrap items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Fazdecore Home">
            <Image height={38} width={38} src="/images/logo/logo.png" alt="Logo Fazdecore" priority />
            <span className="text-lg font-semibold tracking-[0.03em] text-[#3d2f1d]">FazDecore</span>
          </Link>

          <div className="flex items-center gap-2 lg:order-2">
            <HubungiButton className="btn-gold !hidden px-4 py-2 text-sm lg:!inline-flex">Hubungi Kami</HubungiButton>
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center rounded-lg border border-[#e4d8c4] p-2 text-[#8d6f46] transition hover:bg-[#f8f2e8] lg:hidden"
              aria-controls="mobile-menu"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          </div>

          <div className="hidden lg:flex lg:w-auto lg:order-1">
            <NavLinks />
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          id="mobile-menu"
          className="mobile-overlay fixed inset-0 z-[100] flex h-dvh w-screen flex-col overflow-y-auto"
        >
          <div className="container-section flex items-center justify-between border-b border-[#e8dfd1] py-3">
            <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
              <Image height={38} width={38} src="/images/logo/logo.png" alt="Logo Fazdecore" />
              <span className="text-lg font-semibold tracking-[0.03em] text-[#3d2f1d]">FazDecore</span>
            </Link>
            <button
              onClick={closeMenu}
              aria-label="Tutup menu"
              className="inline-flex items-center rounded-lg border border-[#e4d8c4] p-2 text-[#8d6f46] transition hover:bg-[#f8f2e8]"
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
          <div className="flex flex-1 items-center justify-center px-8">
            <NavLinks variant="overlay" onNavigate={closeMenu} />
          </div>
          <div className="border-t border-[#e8dfd1] px-6 pb-10 pt-5">
            <HubungiButton className="btn-gold w-full py-3 text-base">Hubungi Kami</HubungiButton>
          </div>
        </div>
      )}
    </header>
  );
}
