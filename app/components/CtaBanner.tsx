import Link from "next/link";
import Image from "next/image";

export default function CtaBanner() {
  return (
    <section
      id="zapisy"
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80&auto=format&fit=crop')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#212121]/85" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo watermark */}
        <div className="flex justify-center mb-8 opacity-30">
          <Image
            src="/logo-pantera-bw.png"
            alt="Pantera"
            width={80}
            height={80}
            className="invert"
          />
        </div>

        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Gotowy na pierwszy krok?
        </h2>
        <p
          className="text-white/80 text-lg mb-8 max-w-2xl mx-auto"
          style={{ fontFamily: "var(--font-lato)" }}
        >
          Przyjdź, zobacz nasze dojo i sprawdź, czy Pantera to miejsce dla
          Ciebie. Pierwszy trening jest niezobowiązujący.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="mailto:kontakt@pantera.waw.pl"
            className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] px-8 py-4 text-base font-bold text-white hover:bg-[#e55e00] transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Zapisz się na zajęcia
          </Link>
          <Link
            href="tel:508689718"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/60 px-8 py-4 text-base font-bold text-white hover:border-white hover:bg-white/10 transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Zadzwoń: 508 689 718
          </Link>
        </div>
      </div>
    </section>
  );
}
