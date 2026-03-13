import Link from "next/link";

const paths = [
  {
    id: "dzieci",
    title: "Dla Dzieci",
    subtitle: "Krav Maga Kids / Karate",
    description:
      "Budujemy odwagę, koncentrację i sportowe nawyki. Uczymy dzieci odpowiedzialności i bezpiecznej zabawy z rówieśnikami.",
    href: "#zajecia",
    linkLabel: "Sprawdź zajęcia dla dzieci",
    image:
      "https://images.unsplash.com/photo-1611891487122-207579d76d9a?w=600&h=500&auto=format&fit=crop&q=80",
    accent: "#FF6B00",
  },
  {
    id: "dorosli",
    title: "Dla Dorosłych",
    subtitle: "Krav Maga / Karate / Power Training",
    description:
      "Skuteczna samoobrona i trening kondycyjny. Zredukuj stres, popraw sylwetkę i poczuj się bezpieczniej w każdej sytuacji.",
    href: "#zajecia",
    linkLabel: "Sprawdź zajęcia dla dorosłych",
    image:
      "https://images.unsplash.com/photo-1549476464-37392f717541?w=600&h=500&auto=format&fit=crop&q=80",
    accent: "#006D77",
  },
  {
    id: "harmonia",
    title: "Harmonia i Zdrowie",
    subtitle: "Tai Chi / 40+",
    description:
      "Spokojny, uważny trening dla ciała i umysłu. Popraw mobilność, równowagę i oddech w kameralnej grupie bez rywalizacji.",
    href: "#zajecia",
    linkLabel: "Sprawdź Tai Chi",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=500&auto=format&fit=crop&q=80",
    accent: "#FF6B00",
  },
];

export default function PathCards() {
  return (
    <section id="zajecia" className="py-20 bg-[#F4F6F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span
            className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Zajęcia
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-[#212121]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Wybierz swoją drogę w Panterze
          </h2>
          <p
            className="mt-4 text-[#212121]/70 text-base max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Stworzyliśmy program szkoleniowy dla wszystkich – od
            przedszkolaków po seniorów.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {paths.map((path) => (
            <div
              key={path.id}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div
                className="h-64 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${path.image}')` }}
              />

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#212121]/90 via-[#212121]/40 to-transparent p-6">
                <p
                  className="text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ color: path.accent, fontFamily: "var(--font-montserrat)" }}
                >
                  {path.subtitle}
                </p>
                <h3
                  className="text-2xl font-extrabold text-white mb-2"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {path.title}
                </h3>
                <p
                  className="text-white/80 text-sm leading-relaxed mb-4"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {path.description}
                </p>
                <Link
                  href={path.href}
                  className="inline-flex items-center gap-2 text-sm font-bold transition-colors"
                  style={{ color: path.accent, fontFamily: "var(--font-montserrat)" }}
                >
                  {path.linkLabel}
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
