import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Pantera Family & Sport Club | Sztuki walki Mokotów Warszawa",
  description:
    "Kameralny klub sztuk walki na Mokotowie. Krav Maga, Karate, Tai Chi dla dzieci i dorosłych. Bezpiecznie. Mądrze. Lokalnie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${montserrat.variable} ${lato.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
