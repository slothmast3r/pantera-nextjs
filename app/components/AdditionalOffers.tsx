import Link from "next/link";

const offers = [
  {
    id: "b2b",
    tag: "Firmy",
    title: "Warsztaty dla Firm (B2B)",
    description:
      "Integracja poprzez ruch i naukę samoobrony. Zadbaj o bezpieczeństwo i pewność siebie swojego zespołu. Jednorazowe eventy lub cykliczne benefity dla pracowników.",
    cta: "Dowiedz się więcej",
    href: "#kontakt",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=700&h=450&auto=format&fit=crop&q=80",
  },
  {
    id: "urodziny",
    tag: "Warsztaty",
    title: "Urodziny na sportowo",
    description:
      "Zorganizuj aktywne urodziny dla swojego dziecka w naszym dojo. Sala 115 m², bezpieczne materace, tory przeszkód i elementy karate. Zabawa, ruch i niezapomniane emocje!",
    cta: "Zarezerwuj termin",
    href: "mailto:kontakt@pantera.waw.pl",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&h=450&auto=format&fit=crop&q=80",
  },
];

export default function AdditionalOffers() {
  return (
    <section id="oferta" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Więcej
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-[#212121]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Pantera to także:
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="group rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div
                className="h-52 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 overflow-hidden"
                style={{ backgroundImage: `url('${offer.image}')` }}
              />

              {/* Content */}
              <div className="p-6">
                <span
                  className="text-[#006D77] text-xs font-bold uppercase tracking-wider"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {offer.tag}
                </span>
                <h3
                  className="text-xl font-extrabold text-[#212121] mt-2 mb-3"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {offer.title}
                </h3>
                <p
                  className="text-[#212121]/70 text-sm leading-relaxed mb-5"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  {offer.description}
                </p>
                <Link
                  href={offer.href}
                  className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#e55e00] transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {offer.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
