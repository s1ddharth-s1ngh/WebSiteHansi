import type { Metadata } from "next";
import { Frage, PdfListe } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { pdf } from "@/content/downloads";

export const metadata: Metadata = {
  title: "MIAMI-Methode",
  description: "Hansi Dreifaldts Methode für den mentalen Teil des Tennis: Gelassenheit im Match und beim Lernen.",
};

const sparten = [
  ["Das Was", "Tennis spielen", "Ausrüstung, Regeln, Einzel oder Mannschaft, Wettkampf oder nicht."],
  ["Das Wie", "Technik und Taktik", "Fertigkeit, Verständnis und die Frage, wie du etwas lernst."],
  ["Das Warum", "Motivation und Sinn", "Freunde, Ehrgeiz, Familie, Freude an der Ästhetik."],
  ["Messbar", "Physis", "Kraft, Schnelligkeit, Beweglichkeit und Ausdauer."],
  ["Im Fluss", "Physische Balance", "Motorik, Rhythmus und Bewegungsfluss."],
  ["Im Kopf", "Mentale Balance", "Wille, Konzentration und Fokus."],
  ["Hier und jetzt", "Präsenz", "Alles passt zusammen. Du bist «In the Zone»."],
];

export default function Miami() {
  return (
    <>
      <Seitenkopf titel="MIAMI-Methode" lage="translate(110 30) rotate(-84) scale(1.8) translate(0 -54.85)" ball={[0.4, 66]}>
        <p>Kein Denken, kein Zögern, kein Zweifeln: Hansis Weg für den Kopf.</p>
      </Seitenkopf>

      <section className="zwei">
        <h2>Im Moment ist das Resultat egal</h2>
        <div>
          <p className="gross">Das Denken lässt sich nicht einfach ausschalten. Aber mit etwas Training kannst du dir für die wichtigen Momente eine gewisse Gelassenheit aneignen.</p>
          <dl className="fakten">
            <div>
              <dt>Im Match</dt>
              <dd>Rückt ein Erfolg in Reichweite, kommt oft die Angst, es doch nicht zu schaffen. Die Weichen stellst du am besten, bevor du anfängst.</dd>
            </div>
            <div>
              <dt>Im Training</dt>
              <dd>Wut auf dich selbst macht dein Spiel kaputt. Die richtigen Emotionen lösen Hemmungen und lassen der Bewegung freien Lauf.</dd>
            </div>
            <div>
              <dt>Für wen</dt>
              <dd>Für Wettkämpfer und genauso für alle, die noch an den Grundbausteinen arbeiten.</dd>
            </div>
          </dl>
          <a className="knopf gruen" href={pdf.miami.href} target="_blank" rel="noopener">
            Hansis Text lesen (PDF, 15 Seiten)
          </a>
        </div>
      </section>

      <section className="buchstaben">
        <ul lang="en">
          {["Mental", "Intelligence", "Addresses", "Momentary", "Indifference"].map((wort) => (
            <li key={wort}>{wort}</li>
          ))}
        </ul>
        <p className="gross" style={{ marginTop: 36 }}>
          Den Namen hat Hansi erfunden. MIAMI klingt nach Sport, Action und Sonne, und der Satz dahinter trifft den Nagel auf den Kopf.
        </p>
      </section>

      <section className="gruenflaeche">
        <div className="titel">
          <h2>Die sieben freien Künste des Tennis</h2>
          <p>Hansis Gerüst lehnt sich an die Bildungsfächer der römischen Antike an. Keine Sparte trägt den Sport allein.</p>
        </div>
        <ol className="feld sparten">
          {sparten.map(([frage, titel, text]) => (
            <li key={titel}>
              <small>{frage}</small>
              <h3>{titel}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="zwei">
        <h2>Zum Lesen</h2>
        <PdfListe pdf={[pdf.miami, pdf.tipp]} />
      </section>

      <Frage titel="Verlierst du im Kopf?">Sprich mit Hansi darüber, auf dem Platz oder per WhatsApp.</Frage>
    </>
  );
}
