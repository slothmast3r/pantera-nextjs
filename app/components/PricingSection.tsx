import Link from "next/link";

const plans = [
  {
    id: "junior",
    name: 'Pakiet "Junior"',
    subtitle: "Dla Dzieci i Młodzieży",
    price: "250",
    featured: false,
    features: [
      "Krav Maga Kids lub Karate",
      "Grupy wiekowe 4–16 lat",
      "Egzaminy na pasy",
      "Kameralne grupy (max 12 os.)",
      "Dostęp do eventów klubowych",
    ],
    cta: "Zapisz się",
    href: "#zapisy",
  },
  {
    id: "wojownik",
    name: 'Pakiet "Wojownik"',
    subtitle: "Dla Dorosłych",
    price: "300",
    featured: true,
    features: [
      "Krav Maga lub Karate",
      "Nielimitowane zajęcia grupowe",
      "Power Training w cenie",
      "Kameralne grupy (max 10 os.)",
      "Elastyczny grafik",
      "Wsparcie społeczności klubu",
    ],
    cta: "Zapisz się",
    href: "#zapisy",
  },
  {
    id: "indywidualne",
    name: "Treningi Indywidualne",
    subtitle: "Maksymalne efekty w Twoim tempie",
    price: null,
    featured: false,
    features: [
      "100% uwagi instruktora",
      "Krav Maga / Samoobrona / Boks",
      "Elastyczne godziny (poranne, weekendy)",
      "Plan treningowy na miarę",
      "Szybkie postępy",
    ],
    cta: "Umów się",
    href: "tel:508689718",
  },
];

export default function PricingSection() {
  return (
    <section id="platnosci" className="py-20 bg-[#F4F6F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Cennik
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-[#212121]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Zainwestuj w siebie i swoje bezpieczeństwo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.featured
                  ? "bg-[#212121] text-white shadow-2xl scale-105"
                  : "bg-white text-[#212121] shadow-sm border border-gray-100"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span
                    className="bg-[#FF6B00] text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    Najpopularniejszy
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3
                  className={`text-lg font-extrabold ${plan.featured ? "text-white" : "text-[#212121]"}`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mt-1 ${plan.featured ? "text-white/70" : "text-[#212121]/60"}`}
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {plan.subtitle}
                </p>
              </div>

              {plan.price ? (
                <div className="mb-6">
                  <span
                    className={`text-5xl font-extrabold ${plan.featured ? "text-[#FF6B00]" : "text-[#212121]"}`}
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ml-1 ${plan.featured ? "text-white/60" : "text-[#212121]/60"}`}
                    style={{ fontFamily: "var(--font-lato)" }}
                  >
                    zł / mc*
                  </span>
                </div>
              ) : (
                <div className="mb-6">
                  <span
                    className="text-xl font-bold text-[#FF6B00]"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    Wycena indywidualna
                  </span>
                </div>
              )}

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.featured ? "text-[#FF6B00]" : "text-[#006D77]"}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span
                      className={`text-sm ${plan.featured ? "text-white/85" : "text-[#212121]/75"}`}
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`w-full inline-flex items-center justify-center rounded-full py-3 text-sm font-bold transition-colors ${
                  plan.featured
                    ? "bg-[#FF6B00] text-white hover:bg-[#e55e00]"
                    : "border-2 border-[#212121] text-[#212121] hover:bg-[#212121] hover:text-white"
                }`}
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p
          className="text-center text-xs text-[#212121]/50 mt-6"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          * Ceny orientacyjne. Możliwe zniżki rodzinne i pakiety semestralne.{" "}
          <Link href="#kontakt" className="underline hover:text-[#FF6B00]">
            Skontaktuj się z nami.
          </Link>
        </p>
      </div>
    </section>
  );
}
