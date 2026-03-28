"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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
    { href: "/paket", label: "Paket" },
    { href: "/layanan", label: "Layanan" },
    { href: "/testimoni", label: "Testimoni" },
  ];

  const containerRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const updateIndicator = (href?: string) => {
    const activeHref = href ?? pathname;
    if (!activeHref) return;

    const container = containerRef.current;
    const linkEl = linkRefs.current[activeHref];
    if (!container || !linkEl) return;

    const containerRect = container.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    setIndicator({ left: linkRect.left - containerRect.left, width: linkRect.width });
  };

  useEffect(() => {
    updateIndicator();
    const onResize = () => updateIndicator();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (variant === "overlay") {
    return (
      <ul className="flex flex-col items-center gap-4 text-base font-medium">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              className={`block rounded-full px-6 py-3 transition ${
                pathname === link.href
                  ? "bg-[#f2e8d8] text-[#634828]"
                  : "text-[#8b7352] hover:bg-[#f8f0e2] hover:text-[#503a22]"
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
    <ul
      ref={containerRef}
      onMouseLeave={() => updateIndicator()}
      className="relative mt-4 flex flex-col font-medium lg:mt-0 lg:flex-row lg:gap-x-8"
    >
      <span className="nav-underline-indicator" style={{ left: indicator.left, width: indicator.width }} />
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            ref={(el) => {
              linkRefs.current[link.href] = el;
            }}
            onMouseEnter={() => updateIndicator(link.href)}
            className={`block px-3 py-2 transition-colors lg:px-0 lg:py-1 ${
              pathname === link.href
                ? "font-semibold text-[#5f472b]"
                : "text-[#8f7758] hover:text-[#5c4429]"
            }`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
