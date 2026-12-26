import type { Metadata } from "next";
import { Frage, PdfListe } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { inGruppe } from "@/content/downloads";
import { MAIL, WHATSAPP } from "@/content/kontakt";

export const metadata: Metadata = {
  title: "Anmeldungen und PDF",
  description: "Alle Anmeldeformulare, Flyer und Texte von Dreifaldt Tennis zum Herunterladen.",
};

export default function Anmeldungen() {
  return (
    <>
      <Seitenkopf titel="Anmeldungen und PDF" lage="translate(106 25) rotate(7) scale(1.5) translate(0 -109.7)" ball={[17, 109.7]}>
        <p>Alle Formulare, Flyer und Texte der Tennisschule an einem Ort.</p>
      </Seitenkopf>

      <section className="zwei" id="aktuell">
        <div>
          <h2>Jetzt aktuell</h2>
          <p className="gross">Warst du im Herbsttraining dabei? Dann musst du dich für den Winter nicht neu anmelden.</p>
        </div>
        <PdfListe pdf={inGruppe("aktuell")} />
      </section>

      <section className="hell" id="so-gehts">
        <h2>So meldest du dich an</h2>
        <ol className="schritte">
          <li>
            <h3>Ausfüllen</h3>
            <p>PDF herunterladen, ausdrucken und ausfüllen. Bei Kindern unterschreiben die Eltern.</p>
          </li>
          <li>
            <h3>Fotografieren</h3>
            <p>Ein Foto mit dem Handy genügt. Ein Scan geht auch.</p>
          </li>
          <li>
            <h3>Schicken</h3>
            <p>
              Per <a href={WHATSAPP}>WhatsApp an 079 322 26 26</a> oder per E-Mail an <a href={MAIL}>tshd@bluewin.ch</a>.
            </p>
          </li>
        </ol>
      </section>

      <section className="zwei" id="lesen">
        <h2>Zum Lesen</h2>
        <PdfListe pdf={inGruppe("lesen")} />
      </section>

      <section className="zwei hell" id="archiv">
        <div>
          <h2>Archiv&nbsp;2026: Kurse</h2>
          <p className="gross">Diese Formulare sind abgelaufen. Sie zeigen dir, was die Kurse gekostet haben und wie sie abliefen. Die neuen folgen.</p>
        </div>
        <PdfListe pdf={inGruppe("kurse")} />
      </section>

      <section className="zwei hell anschluss">
        <h2>Archiv 2026: Camps und Events</h2>
        <PdfListe pdf={inGruppe("camps")} />
      </section>

      <Frage titel="Etwas nicht gefunden?">Schreib uns oder ruf an, Montag bis Freitag von 8 bis 20 Uhr.</Frage>
    </>
  );
}
