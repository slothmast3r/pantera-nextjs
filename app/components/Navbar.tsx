"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "O nas", href: "#o-nas" },
  { label: "Zajęcia", href: "#zajecia" },
  { label: "Oferta", href: "#oferta" },
  { label: "Grafik", href: "#grafik" },
  { label: "Płatności", href: "#platnosci" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo-pantera.svg"
              alt="Pantera Family & Sport Club"
              width={140}
              height={52}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#212121] hover:text-[#FF6B00] transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA button */}
          <Link
            href="#zapisy"
            className="hidden lg:inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#e55e00] transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Zapisy
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Otwórz menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-[#212121] transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 bg-[#212121] transition-all ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-[#212121] transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#212121] hover:text-[#FF6B00] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#zapisy"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#FF6B00] px-6 py-3 text-sm font-bold text-white hover:bg-[#e55e00] transition-colors mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Zapisy
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
