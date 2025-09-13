"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinksProps = {
  variant?: "default" | "overlay";
  onNavigate?: () => void;
};

export default function NavLinks({ variant = "default", onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Beranda" },
    { href: "/dekorasi", label: "Dekorasi" },
    { href: "/kategori", label: "Kategori" },
  ];

  if (variant === "overlay") {
    return (
      <ul className="flex flex-col items-center justify-center gap-3 text-base font-medium">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className={`block rounded-full px-4 py-2 transition-colors ${
                pathname === link.href
                  ? "text-white bg-gold/20"
                  : "text-gold hover:text-white hover:bg-gold/20"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`block py-2 pr-4 pl-3 ${
              pathname === link.href ? "text-white" : "text-gold"
            } border-b border-gray-100 hover:text-white lg:hover:bg-transparent lg:border-0 lg:p-0`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
