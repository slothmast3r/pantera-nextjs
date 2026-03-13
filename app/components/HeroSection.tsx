import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555597673-b21d5c935865?w=1920&q=80&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#212121]/75" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 pt-36">
        <div className="max-w-2xl">
          {/* Star rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-[#FF6B00]">
              {"★★★★★".split("").map((star, i) => (
                <span key={i} className="text-xl">
                  {star}
                </span>
              ))}
            </div>
            <span
              className="text-white/80 text-sm"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              5.0 Google
            </span>
          </div>

          {/* H1 */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            <span className="text-white">Sztuki walki i rozwój.</span>
            <br />
            <span className="text-[#FF6B00]">Mądrze.</span>
            <br />
            <span className="text-white">Bezpiecznie. Lokalnie.</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-white/85 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Rodzinny klub sportowy na Mokotowie. Budujemy pewność siebie dzieci
            i formę dorosłych w atmosferze wzajemnego szacunku.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <Link
              href="#zapisy"
              className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-8 py-4 text-base font-bold text-white hover:bg-[#e55e00] transition-colors"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Zapisz się na pierwszy trening
            </Link>
          </div>

          {/* Social proof */}
          <p
            className="mt-5 text-white/60 text-sm"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            Zaufali nam rodzice i firmy z Mokotowa. Średnia ocen 5.0 w Google.
          </p>
        </div>
      </div>
    </section>
  );
}
