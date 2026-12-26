import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Kopf } from "@/components/kopf";
import { Schriftzug } from "@/components/schriftzug";
import { Ziel } from "@/components/ziel";
import { MAIL, TEL, WHATSAPP } from "@/content/kontakt";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Dreifaldt Tennis: Tennisschule im TC Leimental, Therwil", template: "%s | Dreifaldt Tennis" },
  description: "Tennisschule von Hansi Dreifaldt im TC Leimental in Therwil. Training für Kids, Junioren, Erwachsene und Seniors, seit 1986.",
  icons: "/img/wappen.svg",
  // Bis Hansi die Seite freigibt: nicht in Suchmaschinen
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#00331f" };

const seiten: [string, [string, string][]][] = [
  [
    "Tennisschule",
    [
      ["Kurse und Preise", "/tennisschule-kurse/"],
      ["Kids und Junioren", "/kids-juniors/"],
      ["Seniors", "/seniors/"],
      ["MIAMI-Methode", "/miami/"],
    ],
  ],
  [
    "Club",
    [
      ["Events und Camps", "/events-turniere/"],
      ["TC Leimental", "/tennisclubs/"],
      ["Anmeldungen und PDF", "/anmeldungen/"],
      ["Über uns", "/ueber-uns/"],
    ],
  ],
  [
    "Kontakt",
    [
      ["Alle Kontakte", "/kontaktieren-sie-uns/"],
      ["WhatsApp", WHATSAPP],
      ["079 322 26 26", TEL],
      ["tshd@bluewin.ch", MAIL],
    ],
  ],
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de-CH">
      <body>
        <noscript>
          <style>{`.kopf { background: #00331f !important; } .menue-knopf, .kopf nav { display: none !important; } .tel { margin-left: auto; }`}</style>
        </noscript>
        <Schriftzug />
        <a className="skip" href="#inhalt">
          Zum Inhalt
        </a>
        <Kopf />
        <main id="inhalt">{children}</main>
        <footer>
          <div className="fuss-marke">
            <img src="/img/wappen-hell.svg" width="94" height="108" loading="lazy" alt="Wappen von Dreifaldt Tennis mit dem Motto hic et nunc, seit 1986" />
            <p>Dreifaldt Tennis, die Tennisschule im TC Leimental</p>
          </div>
          {seiten.map(([titel, links]) => (
            <nav key={titel} aria-label={titel}>
              <h2>{titel}</h2>
              <ul>
                {links.map(([text, href]) => (
                  <li key={href}>
                    <Ziel href={href}>{text}</Ziel>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <p className="rechte">© Hansi Dreifaldt</p>
        </footer>
        <div className="leiste">
          <a href={WHATSAPP}>WhatsApp</a>
          <a href={TEL} aria-label="Anrufen: 079 322 26 26">
            079 322 26 26
          </a>
        </div>
      </body>
    </html>
  );
}
