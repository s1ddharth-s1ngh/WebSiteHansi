import type { Metadata } from "next";
import { Frage, PdfListe } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { pdf } from "@/content/downloads";

export const metadata: Metadata = {
  title: "Seniors",
  description: "Tennis für Seniors rund um den TC Leimental: Interclub, Plauschturniere, Turniersaison und Hansis Tipp des Monats.",
};

export default function Seniors() {
  return (
    <>
      <Seitenkopf titel="Seniors" lage="translate(112 22) rotate(14) scale(1.8) translate(-118.85 -54.85)" ball={[133, 49]}>
        <p>News und Besonderes für alle, die schon ein paar Saisons in den Beinen haben.</p>
      </Seitenkopf>

      <section className="bild-text">
        <img src="/img/seniors.webp" width="1183" height="854" alt="Hansi Dreifaldt und drei Teamkollegen in roten Jacken lachen auf dem Platz." />
        <div>
          <h2>Wird man da nicht «gluschtig»?</h2>
          <p className="gross">Wir wollen familiär bleiben und die Seniors aus der Region zusammenbringen, vielleicht auch mit jenen aus der übrigen Schweiz.</p>
          <dl className="fakten">
            <div>
              <dt>Lokal und national</dt>
              <dd>Interclub, Basler Meisterschaften und Clubmeisterschaften.</dd>
            </div>
            <div>
              <dt>International</dt>
              <dd>Die Seniorentour der ITF. Hansi spielt selbst mit.</dd>
            </div>
            <div>
              <dt>Zum Plausch</dt>
              <dd>Plauschturniere und Events beim TC Leimental und in der Region.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="zwei hell">
        <div>
          <h2>Die Saison im Rückblick</h2>
          <p className="gross">Hier konntest du dich 2026 anmelden. Die Daten für 2027 folgen.</p>
        </div>
        <dl className="fakten">
          <div>
            <dt>19. April</dt>
            <dd>Eröffnungsturnier des TC Leimental</dd>
          </div>
          <div>
            <dt>Mai</dt>
            <dd>Interclub aller Kategorien</dd>
          </div>
          <div>
            <dt>ab 12. Juni</dt>
            <dd>Basler Meisterschaften</dd>
          </div>
          <div>
            <dt>16. August</dt>
            <dd>Beginn der Clubmeisterschaften des TC Leimental</dd>
          </div>
        </dl>
      </section>

      <section className="zitat">
        <blockquote>Stell dir vor, du spielst auf dem Dach eines Hochhauses. Die Linien sind die Dachkante.</blockquote>
        <p className="gross">Hinter dir der Abgrund, vor dir viel Platz. Wohin gehst du? Genau: nach vorne, dem Ball entgegen. Das ist Hansis Tipp des Monats, ein kleiner Mentalratgeber.</p>
        <a className="weiter" href={pdf.tipp.href} target="_blank" rel="noopener">
          Den ganzen Tipp lesen (PDF)
        </a>
      </section>

      <section className="bild-text um">
        <figure>
          <img src="/img/bol.webp" width="900" height="1082" loading="lazy" alt="Hansi Dreifaldt lächelt und hält einen Pokal in der Hand." />
          <figcaption>Hansi an einem Seniorenturnier in Bol, Kroatien.</figcaption>
        </figure>
        <div>
          <h2>Es ist nie zu spät für einen Tipp</h2>
          <p className="gross">Wie schwierig es mit zunehmendem Alter wird, etwas an der Technik zu ändern, wissen wir alle.</p>
          <p>Darum gibt Hansi hier kleine Tipps: ein technisches oder taktisches Detail, das du zu deinem Vorteil nutzen kannst, mit dem Körper und mit dem Kopf. Du brauchst dafür nur etwas Offenheit und Lust am Ausprobieren.</p>
        </div>
      </section>

      <section className="zwei">
        <h2>Zum Lesen</h2>
        <PdfListe pdf={[pdf.tipp, pdf.miami, pdf.news]} />
      </section>

      <Frage titel="Lust auf ein Spiel?">Frag Hansi, was in der Region als Nächstes ansteht.</Frage>
    </>
  );
}
