import type { Metadata } from "next";
import { Orte } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { Ziel } from "@/components/ziel";
import { MAIL, TEL, TEL_BUERO, WHATSAPP } from "@/content/kontakt";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "WhatsApp, Telefon, E-Mail und Adressen von Dreifaldt Tennis in Therwil, Allschwil und Biel-Benken.",
};

export default function Kontakt() {
  return (
    <>
      <Seitenkopf titel="Kontakt" lage="translate(72 8) rotate(30) scale(1.5) translate(-54.85 -109.7)" ball={[76, 96]}>
        <p>Eine Nachricht genügt. Montag bis Freitag, 8 bis 20 Uhr.</p>
      </Seitenkopf>

      <section className="bild-text">
        <img src="/img/hansi-francesca.webp" width="1024" height="768" alt="Hansi Dreifaldt und seine Frau Francesca Cerisola lachen vor einem See." />
        <div>
          <h2>Schreib oder ruf an</h2>
          <dl className="fakten wege-liste">
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a className="weg-link" href={WHATSAPP}>
                  Nachricht an Hansi
                </a>
              </dd>
            </div>
            <div>
              <dt>Hansi Dreifaldt, Leiter und Trainer</dt>
              <dd>
                <a className="weg-link" href={TEL}>
                  079 322 26 26
                </a>
              </dd>
            </div>
            <div>
              <dt>Francesca Cerisola, Administration</dt>
              <dd>
                <a className="weg-link" href={TEL_BUERO}>
                  079 291 91 48
                </a>
              </dd>
            </div>
            <div>
              <dt>E-Mail</dt>
              <dd>
                <a className="weg-link" href={MAIL}>
                  tshd@bluewin.ch
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="hell">
        <h2>Hier findest du uns</h2>
        <Orte />
      </section>

      <section className="zwei">
        <h2>Schon entschieden?</h2>
        <div>
          <p className="gross">Dann lade das passende Formular herunter und schick es ausgefüllt an Hansi.</p>
          <Ziel className="weiter" href="/anmeldungen/">
            Alle Formulare und PDF
          </Ziel>
        </div>
      </section>
    </>
  );
}
