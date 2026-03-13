import Link from "next/link";
import Image from "next/image";

const mentors = [
  {
    id: "michal",
    name: "Michał Jaworski",
    role: "Krav Maga & Samoobrona",
    subtitle: "Główny Instruktor, Współzałożyciel",
    description:
      "Ponad 20 lat doświadczenia. Czarny pas 3 DAN w Aikido, instruktor Krav Maga i boksu. Buduje autorytet oparty na szacunku i dobrej energii.",
    image:
      "https://images.unsplash.com/photo-1540569876662-57d39b843fce?w=200&h=200&auto=format&fit=crop&q=80",
  },
  {
    id: "tomasz",
    name: "Tomasz Lewkowicz",
    role: "Karate & Power Training",
    subtitle: "Instruktor, Sędzia Międzynarodowy",
    description:
      "Ponad 25 lat doświadczenia. Medalista turniejów krajowych, sędzia OZK WM. Łączy techniczny trening z wychowaniem w duchu fair play.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&auto=format&fit=crop&q=80",
  },
  {
    id: "janusz",
    name: "Janusz Żuchowski",
    role: "Tai Chi & Qi Gong",
    subtitle: "Instruktor Tai Chi Chuan",
    description:
      "19 lat praktyki Tai Chi Chuan i Qi Gong. Uczeń Mariusza Szewczyka — założyciela Polskiej Akademii Wushu. Kładzie nacisk na akceptację własnych możliwości.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&auto=format&fit=crop&q=80",
  },
];

export default function MentorsSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative teal stripes */}
      <div className="absolute right-0 top-1/4 flex flex-col gap-3 opacity-20 pointer-events-none" aria-hidden>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-2 bg-[#006D77] rounded-l-full" style={{ width: `${60 + i * 20}px` }} />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Kadra
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-[#212121]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Twoi mentorzy w sztuce walki
          </h2>
          <p
            className="mt-4 text-[#212121]/70 text-base max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Jesteśmy zespołem, który łączy doświadczenie wojownika z mądrością
            nauczyciela. Pomożemy Ci przejść drogę od podstaw do poziomu
            zaawansowanego w bezpieczny i przemyślany sposób.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mentors.map((mentor) => (
            <div key={mentor.id} className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <Image
                  src={mentor.image}
                  alt={mentor.name}
                  width={128}
                  height={128}
                  className="rounded-full object-cover w-full h-full border-4 border-[#F4F6F8] shadow-md"
                />
              </div>
              <h3
                className="text-lg font-extrabold text-[#212121]"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {mentor.name}
              </h3>
              <p
                className="text-[#FF6B00] text-xs font-bold uppercase tracking-wider mt-1"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {mentor.role}
              </p>
              <p
                className="text-[#006D77] text-xs mt-0.5 mb-3"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                {mentor.subtitle}
              </p>
              <p
                className="text-[#212121]/70 text-sm leading-relaxed"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                {mentor.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="#o-nas"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#212121] px-8 py-3 text-sm font-bold text-[#212121] hover:bg-[#212121] hover:text-white transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Poznaj naszą kadrę
          </Link>
        </div>
      </div>
    </section>
  );
}
