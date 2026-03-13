import Link from "next/link";

const benefits = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Bezpieczeństwo",
    description:
      "Bezpieczeństwo ponad wszystko. Dbamy o technikę i przestrzeń, ucząc reagowania na zagrożenia z poszanowaniem zdrowia.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Kameralność",
    description:
      "Butikowy klub z rodzinną atmosferą, z dala od tłumów masowych siłowni.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
      </svg>
    ),
    title: "Profesjonalna kadra",
    description:
      "Nasi instruktorzy to doświadczeni praktycy i mentorzy. Przekazujemy wiedzę metodycznie, cierpliwie i z szacunkiem.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: "Rodzinna społeczność",
    description:
      "Łączymy pokolenia. Wspieramy rodziców i tworzymy środowisko, w którym całe rodziny czują się jak u siebie.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "Wsparcie Fundacji",
    description:
      "Działamy z Fundacją „Zawsze w Formie\", promując bezpieczeństwo i zdrowy styl życia w szkołach.",
  },
];

export default function BenefitsSection() {
  return (
    <section id="o-nas" className="py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <div className="w-full lg:w-5/12 flex-shrink-0">
            <div
              className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1518611507436-f9221403cca2?w=800&h=600&auto=format&fit=crop&q=80')",
              }}
            />
          </div>

          {/* Content */}
          <div className="w-full lg:w-7/12">
            <span
              className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-3 block"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Dlaczego my?
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-[#212121] mb-8 leading-tight"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Więcej niż klub sportowy.{" "}
              <span className="text-[#FF6B00]">Miejsce, które rozwija charakter.</span>
            </h2>

            <ul className="space-y-5">
              {benefits.map((b) => (
                <li key={b.title} className="flex items-start gap-4">
                  <span className="flex-shrink-0 mt-0.5 text-[#006D77]">{b.icon}</span>
                  <div>
                    <h3
                      className="font-bold text-[#212121] text-base"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {b.title}
                    </h3>
                    <p
                      className="text-[#212121]/70 text-sm leading-relaxed mt-0.5"
                      style={{ fontFamily: "var(--font-lato)" }}
                    >
                      {b.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex gap-4">
              <Link
                href="#o-nas"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#FF6B00] hover:text-[#e55e00] transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Więcej o nas
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="#zajecia"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#006D77] hover:text-[#005a63] transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Zajęcia →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
