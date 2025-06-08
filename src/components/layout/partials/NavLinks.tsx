"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks() {
  const pathname = usePathname();
  const links = [
    { href: "/", label: "Beranda" },
    { href: "/dekorasi", label: "Dekorasi" },
    { href: "/kategori", label: "Kategori" },
  ];

  return (
    <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`block py-2 pr-4 pl-3 ${pathname === link.href ? "text-white" : "text-gold"} border-b border-gray-100 hover:text-white lg:hover:bg-transparent lg:border-0 lg:p-0`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}