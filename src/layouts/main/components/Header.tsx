"use client"

import { useEffect } from "react";
import useScrollPosition from "@/hooks/useScrollPosition";
import Link from "next/link";
import Image from "next/image";
import useMenuToggle from "@/hooks/useMenuToggle";
import HubungiButton from "@/features/main/home/components/HubungiButton";
import NavLinks from "./NavLinks";

export default function Header() {
  const isScrolled = useScrollPosition(50);
  const { isMenuOpen, toggleMenu, closeMenu } = useMenuToggle(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "backdrop-blur-md bg-dark-gray/75 border-b border-white/10"
          : "bg-dark-gray/60 backdrop-blur-sm"
      }`}
    >
      <nav className="px-6 lg:px-12 py-3 text-gold">
        <div className="flex flex-wrap justify-between items-center">
          <Link href={"/"} className="flex items-center">
            <Image
              height={36}
              width={36}
              src="/images/logo/logo.png"
              className="mr-3"
              alt="Logo"
            />
            <span className="self-center text-xl font-semibold whitespace-nowrap">
              Fazdecore
            </span>
          </Link>
          <div className="flex items-center lg:order-2">
            <HubungiButton
              className="btn-shine text-white bg-gold hover:bg-gold/80 font-medium rounded-full text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 duration-300 focus:outline-none cursor-pointer shadow-[var(--shadow-elevated)]"
            >
              Hubungi
            </HubungiButton>
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center p-2 ml-1 text-sm text-gold rounded-lg lg:hidden hover:text-white hover:bg-gold focus:outline-none"
              aria-controls="mobile-menu-2"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`w-6 h-6 ${isMenuOpen ? "hidden" : "block"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <svg
                className={`w-6 h-6 ${isMenuOpen ? "block" : "hidden"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex lg:w-auto lg:order-1">
            <NavLinks />
          </div>
        </div>
      </nav>

      {/* Mobile full-screen overlay menu */}
      {isMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] w-screen h-dvh flex flex-col overflow-y-auto bg-dark-gray text-white"
          style={{ minHeight: "100vh" }}
          id="mobile-menu-2"
        >
          <div className="flex items-center justify-between px-6 pt-3">
            <Link href={"/"} className="flex items-center" onClick={closeMenu}>
              <Image height={36} width={36} src="/images/logo/logo.png" className="mr-3" alt="Logo" />
              <span className="text-xl font-semibold text-gold">Fazdecore</span>
            </Link>
            <button
              onClick={closeMenu}
              aria-label="Tutup menu"
              className="inline-flex items-center p-2 text-sm text-gold rounded-lg hover:text-white hover:bg-gold focus:outline-none"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </button>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6">
            <NavLinks variant="overlay" onNavigate={closeMenu} />
          </div>
        </div>
      )}
    </header>
  );
}
