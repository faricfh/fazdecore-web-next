"use client"

import useScrollPosition from "@/hooks/useScrollPosition";
import Link from "next/link";
import Image from "next/image";
import NavLinks from "./partials/NavLinks";
import useMenuToggle from "@/hooks/useMenuToggle";

export default function Header() {

  const isScrolled = useScrollPosition(50);
  const { isMenuOpen, toggleMenu } = useMenuToggle(false);

  const handleHubungiClick = () => {
    const input = document.getElementById("wa-link") as HTMLInputElement | null;
    if (input && input.value) {
      const waLink = input.value;
      window.open(waLink, "_blank");
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-dark-gray transition-shadow duration-300 ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <nav className="px-6 lg:px-12 py-3 text-gold">
        <div className="flex flex-wrap justify-between items-center">
          <Link href={"/"} className="flex items-center">
            <Image
              height={36}
              width={36}
              src="/images/logo.png"
              className="mr-3"
              alt="Logo"
            />
            <span className="self-center text-xl font-semibold whitespace-nowrap">
              Fazdecore
            </span>
          </Link>
          <div className="flex items-center lg:order-2">
            <button
              onClick={handleHubungiClick}
              className="text-white bg-gold hover:bg-opacity-80 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 duration-300 focus:outline-none"
            >
              Hubungi
            </button>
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
          <div
            className={`justify-between items-center w-full lg:flex lg:w-auto lg:order-1 ${
              isMenuOpen ? "block" : "hidden"
            }`}
            id="mobile-menu-2"
          >
            <NavLinks />
          </div>
        </div>
      </nav>
    </header>
  );
}
