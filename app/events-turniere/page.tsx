import type { Metadata } from "next";
import { Frage, PdfListe } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { pdf } from "@/content/downloads";
import { WHATSAPP } from "@/content/kontakt";

export const metadata: Metadata = {
  title: "Events und Camps",
  description: "Feriencamps, Juniorengrill, Clubmeisterschaften und Casino Royale: was bei Dreifaldt Tennis und im TC Leimental das ganze Jahr läuft.",
};

export default function Events() {
  return (
    <>
      <Seitenkopf titel="Events und Camps" lage="translate(133 14) rotate(6) scale(2) translate(-118.85 -13.7)" ball={[126, 22]}>
        <p>Trainieren, spielen, zusammen essen: Neben dem Kurs läuft im Club das ganze Jahr etwas.</p>
      </Seitenkopf>

      <section className="bild-text" id="camps">
        <img src="/img/camp.webp" width="884" height="591" alt="Kinder und Jugendliche beim gemeinsamen Mittagessen im Tenniscamp." />
        <div>
          <h2>Feriencamps</h2>
          <p className="gross">Eine Woche Tennis mit Gleichgesinnten, für Einsteiger bis geübte Spieler.</p>
          <p>Wir trainieren und spielen in verschiedenen Alters- und Spielkategorien, üben Technik und Taktik und spielen Matches im Einzel und im Doppel. Wer will, isst danach im Club zu Mittag.</p>
        </div>
      </section>

      <section className="zwei hell">
        <div>
          <h2>Camps auf einen Blick</h2>
          <p className="hinweis">
            Die Daten und Preise für 2027 folgen. <a href={WHATSAPP}>Frag Hansi per WhatsApp</a>, dann weisst du es zuerst.
          </p>
        </div>
        <dl className="fakten">
          <div>
            <dt>Zeit</dt>
            <dd>Jeweils von 9 bis 12 Uhr, beim TC Leimental in Therwil.</dd>
          </div>
          <div>
            <dt>Kosten</dt>
            <dd>250.– pro Woche oder 50.– pro Tag, bar während der Campwoche. Im Frühling dauert eine Woche vier Tage und kostet 200.– (Stand 2025/26).</dd>
          </div>
          <div>
            <dt>Teilnehmer</dt>
            <dd>Ein Camp findet ab 4 Anmeldungen statt.</dd>
          </div>
          <div>
            <dt>Frühling 2026</dt>
            <dd>30. März bis 2. April und 7. bis 10. April</dd>
          </div>
          <div>
            <dt>Sommer 2026</dt>
            <dd>29. Juni bis 3. Juli und 3. bis 7. August</dd>
          </div>
          <div>
            <dt>Herbst 2026</dt>
            <dd>28. September bis 2. Oktober und 5. bis 9. Oktober</dd>
          </div>
        </dl>
      </section>

      <section className="bild-text um" id="juniorengrill">
        <img src="/img/juniorengrill.webp" width="1024" height="768" loading="lazy" alt="Hansi Dreifaldt bei der Preisverleihung am Juniorengrill, umringt von Kindern mit Medaillen." />
        <div>
          <h2>Juniorengrill</h2>
          <p className="gross">Turnier am Nachmittag, Grillabend mit den Eltern: so läuten wir im Juni den Sommer ein.</p>
          <p>
            Gespielt wird in sechs Kategorien zwischen 6 und 14 Jahren, um Medaillen und Naturalpreise. Danach treffen sich die Familien bei Wurst, Salat und Trank, und die Kinder lassen den Abend spielend auf dem Platz ausklingen.
          </p>
        </div>
      </section>

      <section className="zwei gruenflaeche">
        <div>
          <h2>So läuft der Tag</h2>
          <p className="gross">Programm und Kosten vom 10. Juni 2026. Das Datum für 2027 folgt.</p>
          <p>Trinkfläschli, Käppli und Sonnencreme nicht vergessen!</p>
        </div>
        <dl className="fakten">
          <div>
            <dt>14:00 Uhr</dt>
            <dd>Kids bis 10 Jahre treffen sich auf dem Platz. Turnier von 14:15 bis etwa 16 Uhr, danach Rangverkündung.</dd>
          </div>
          <div>
            <dt>16:00 Uhr</dt>
            <dd>Junioren ab 11 Jahren sind an der Reihe. Turnier von 16:15 bis etwa 18 Uhr, danach Rangverkündung.</dd>
          </div>
          <div>
            <dt>ab 18:15 Uhr</dt>
            <dd>Grillplausch für alle, mit Würsten, Vegetarischem, Salaten und Brot.</dd>
          </div>
          <div>
            <dt>Kosten</dt>
            <dd>Turnier und Essen sind für die Teilnehmenden gratis. Erwachsene zahlen 15.–, andere Kinder 5.–. Getränke separat.</dd>
          </div>
        </dl>
      </section>

      <section className="zwei" id="club">
        <div>
          <h2>Das Jahr im Club</h2>
          <p className="gross">So war das Jahr 2026 geplant. Die Daten für 2027 folgen.</p>
        </div>
        <dl className="fakten">
          <div>
            <dt>April</dt>
            <dd>Eröffnungsturnier des TC Leimental</dd>
          </div>
          <div>
            <dt>Mai</dt>
            <dd>Interclub aller Kategorien</dd>
          </div>
          <div>
            <dt>Juni</dt>
            <dd>Junioren-Interclub und Juniorengrill</dd>
          </div>
          <div>
            <dt>August und September</dt>
            <dd>Clubmeisterschaften im Einzel und Doppel, Junioren-Clubmeisterschaften</dd>
          </div>
          <div>
            <dt>Nach Ausschreibung</dt>
            <dd>
              Swisstennis-Tagesturnier für alle, die gerne Turniere spielen. Anmeldung über <a href="https://www.swisstennis.ch/">swisstennis.ch</a>
            </dd>
          </div>
        </dl>
      </section>

      <section className="zitat">
        <blockquote>Casino Royale: Gulasch, Poker und Cool Jazz im Clubhaus.</blockquote>
        <p className="gross">Ende Herbst tauschen wir den Schläger gegen die Karten. Der letzte Abend war am 21. November 2026: Apéro, ungarisches Gulasch und Texas Hold’em, mit Einführung für alle, die noch nie gepokert haben.</p>
        <a className="weiter" href={pdf.casino2026.href} target="_blank" rel="noopener">
          Den Flyer ansehen (PDF)
        </a>
      </section>

      <section className="zwei">
        <h2>Formulare und Kalender 2026</h2>
        <PdfListe pdf={[pdf.kalender2026, pdf.camps2026, pdf.campinfos, pdf.sommercamp2026, pdf.grill2026]} />
      </section>

      <Frage titel="Bist du 2027 dabei?">Sag Hansi, welches Camp oder welcher Anlass dich interessiert.</Frage>
    </>
  );
}
