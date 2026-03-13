import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "O nas", href: "#o-nas" },
  { label: "Zajęcia", href: "#zajecia" },
  { label: "Grafik", href: "#grafik" },
  { label: "Cennik", href: "#platnosci" },
  { label: "Kontakt", href: "#kontakt" },
];

const classLinks = [
  { label: "Krav Maga", href: "#zajecia" },
  { label: "Krav Maga Kids", href: "#zajecia" },
  { label: "Karate", href: "#zajecia" },
  { label: "Tai Chi", href: "#zajecia" },
  { label: "Power Training", href: "#zajecia" },
  { label: "Treningi Indywidualne", href: "#zajecia" },
];

const offerLinks = [
  { label: "Warsztaty dla Firm", href: "#oferta" },
  { label: "Dla Szkół", href: "#oferta" },
  { label: "Urodziny na sportowo", href: "#oferta" },
];

const legalLinks = [
  { label: "Regulamin", href: "#regulamin" },
  { label: "Polityka prywatności", href: "#prywatnosc" },
];

function FacebookIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-[#212121] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Image
              src="/logo-pantera.svg"
              alt="Pantera Family & Sport Club"
              width={130}
              height={48}
              className="mb-4 brightness-0 invert"
            />
            <p
              className="text-white/60 text-sm leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              Kameralny klub sztuk walki na Mokotowie. Trenujesz bezpiecznie,
              mądrze i lokalnie.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#FF6B00] hover:border-[#FF6B00] transition-colors"
              >
                <FacebookIcon />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-[#FF6B00] hover:border-[#FF6B00] transition-colors"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Szybkie linki
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/70 text-sm hover:text-[#FF6B00] transition-colors"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Zajęcia
            </h4>
            <ul className="space-y-2">
              {classLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/70 text-sm hover:text-[#FF6B00] transition-colors"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Kontakt
            </h4>
            <address
              className="not-italic text-sm text-white/70 space-y-2"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              <p>Pantera Family &amp; Sport Club</p>
              <p>ul. Powsińska 25, Warszawa</p>
              <p>(Mokotów / Sadyba)</p>
              <p className="pt-2">
                <a href="tel:508689718" className="hover:text-[#FF6B00] transition-colors">
                  508 689 718
                </a>
              </p>
              <p>
                <a
                  href="mailto:kontakt@pantera.waw.pl"
                  className="hover:text-[#FF6B00] transition-colors"
                >
                  kontakt@pantera.waw.pl
                </a>
              </p>
            </address>

            <div className="mt-4 space-y-1">
              {offerLinks.map((l) => (
                <div key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/50 text-xs hover:text-[#FF6B00] transition-colors"
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    {l.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-white/40 text-xs"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            © {new Date().getFullYear()} Pantera Family &amp; Sport Club. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex gap-4">
            {legalLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/40 text-xs hover:text-white/70 transition-colors"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
