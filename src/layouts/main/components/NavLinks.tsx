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
  ];

  // Desktop: single sliding underline indicator
  const containerRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  const updateIndicator = (href?: string) => {
    const activeHref = href ?? pathname;
    if (!activeHref) {
      return;
    }
    const container = containerRef.current;
    const linkEl = linkRefs.current[activeHref];
    if (!container || !linkEl) {
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    const left = linkRect.left - containerRect.left;
    const width = linkRect.width;
    setIndicator({ left, width });
  };

  useEffect(() => {
    // initial + on route change
    updateIndicator();
    const onResize = () => updateIndicator();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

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
                  ? "active text-white bg-gold/10"
                  : "text-gold hover:text-white hover:bg-gold/10"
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
      className="relative flex flex-col mt-4 font-medium lg:flex-row lg:gap-x-8 lg:mt-0"
    >
      <span
        className="nav-underline-indicator"
        style={{ left: `${indicator.left}px`, width: `${indicator.width}px` }}
      />
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            ref={(el) => {
              linkRefs.current[link.href] = el;
            }}
            onMouseEnter={() => updateIndicator(link.href)}
            className={`block py-2 pr-4 pl-3 lg:p-0 transition-colors ${
              pathname === link.href ? "text-white font-semibold" : "text-gold hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
