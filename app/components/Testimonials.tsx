const reviews = [
  {
    id: 1,
    name: "Martyna Kowalska",
    rating: 5,
    text: "Zapisałam syna na Krav Maga Kids i to była najlepsza decyzja. Pan Michał ma niesamowite podejście do dzieci — buduje autorytet przez szacunek, a nie przez strach. Syn chodzi na treningi z uśmiechem od ucha do ucha.",
  },
  {
    id: 2,
    name: "Tomasz Janowski",
    rating: 5,
    text: "Trenuję Krav Maga od pół roku i nie wyobrażam sobie trenowania w innym miejscu. Kameralna atmosfera, świetna kadra, realne techniki. Klub na miarę XXI wieku — polecam każdemu, kto szuka czegoś więcej niż siłownia.",
  },
  {
    id: 3,
    name: "Ola Pietrasz",
    rating: 5,
    text: "Pantera to wyjątkowe miejsce! Trenujemy tu całą rodziną — córka karate, ja Tai Chi. Każdy znalazł coś dla siebie. Atmosfera rodzinna i bezpieczna, dokładnie tak jak reklamują.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[#FF6B00]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#F4F6F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span
            className="text-[#FF6B00] text-xs font-bold tracking-widest uppercase mb-3 block"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Opinie
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-[#212121]"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Co mówią o nas Klubowicze?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4"
            >
              <StarRating count={review.rating} />
              <p
                className="text-[#212121]/75 text-sm leading-relaxed flex-1"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span
                  className="font-bold text-sm text-[#212121]"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {review.name}
                </span>
                <GoogleIcon />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
