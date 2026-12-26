import type { Metadata } from "next";
import { Frage, PdfListe } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { Ziel } from "@/components/ziel";
import { pdf } from "@/content/downloads";

export const metadata: Metadata = {
  title: "Kids und Junioren",
  description: "Tennis für Kinder ab 4 Jahren und Junioren in Therwil: Schnupperkurse, Gruppentraining, Privatlektionen und Wettkampftraining.",
};

export default function Kids() {
  return (
    <>
      <Seitenkopf titel="Kids und Junioren" lage="translate(60 30) rotate(-6) scale(1.6) translate(0 -109.7)" ball={[38, 101]}>
        <p>Der Weg ins Tennis beginnt im Club im eigenen Dorf.</p>
      </Seitenkopf>

      <section className="bild-text" id="kids">
        <img src="/img/kids.webp" width="884" height="591" alt="Ein Trainer übt mit einem Mädchen auf dem Sandplatz, dahinter wartet ein Junge mit Schläger." />
        <div>
          <h2>Kids, 4 bis 7 Jahre</h2>
          <p className="gross">Wo sich die Kids wohlfühlen, etwas lernen und Spass haben, da gefällt es auch den Eltern.</p>
          <p>Die Jüngsten sollen Freude an der Bewegung bekommen, an Fang- und Wurfspielen und am Spiel mit dem Schläger. Kleine Wettspiele gehören dazu, immer kameradschaftlich.</p>
          <p>Wir trainieren regelmässig in Gruppen und machen Camps, kleine Events und Turnierli.</p>
        </div>
      </section>

      <section className="zwei hell" id="schnuppern">
        <div>
          <h2>Schnupperkurs «Tennis for Kids»</h2>
          <p className="gross">Fünf Donnerstage zum Ausprobieren.</p>
        </div>
        <div>
          <dl className="fakten">
            <div>
              <dt>Für wen</dt>
              <dd>Kinder von 4 bis 7 Jahren, die neu anfangen.</dd>
            </div>
            <div>
              <dt>Wann</dt>
              <dd>Donnerstags zwischen 15 und 16 Uhr, 50 bis 55 Minuten. 2026 gab es einen Kurs im Frühling und einen nach den Sommerferien.</dd>
            </div>
            <div>
              <dt>Wo</dt>
              <dd>Draussen beim TC Leimental in Therwil.</dd>
            </div>
            <div>
              <dt>Kosten</dt>
              <dd>125.– pro Kind für alle fünf Mal (Stand 2026).</dd>
            </div>
            <div>
              <dt>Versicherung</dt>
              <dd>Dein Kind muss gegen Unfall versichert sein.</dd>
            </div>
          </dl>
          <p className="hinweis">Die Daten für 2027 folgen.</p>
        </div>
      </section>

      <section className="bild-text um" id="junioren">
        <figure>
          <img src="/img/junioren.webp" width="1600" height="1200" loading="lazy" alt="Magnus Norman und Hansi Dreifaldt mit neun Clubjunioren am Netz." />
          <figcaption>Hinten links: Magnus Norman, einst die Nummer 2 der Welt, an einem Trainingsabend mit unseren Clubjunioren.</figcaption>
        </figure>
        <div>
          <h2>Junioren</h2>
          <p className="gross">Tennis knüpft Kontakte und verbindet, egal in welchem Alter und überall auf der Welt.</p>
          <p>Bei uns bekommen Junioren das Werkzeug dafür: Technik, Taktik und Spiel. Damit ihnen dieser Sport so lange wie möglich erhalten bleibt.</p>
          <p>Es gibt Gruppenkurse, Privatlektionen und Wettkampftraining.</p>
          <Ziel className="weiter" href="/tennisschule-kurse/#preise">
            Preise ansehen
          </Ziel>
        </div>
      </section>

      <section className="zwei gruenflaeche">
        <h2>Mittwoch ist Tennistag</h2>
        <div>
          <p className="gross">Im Winter trainieren Kids und Junioren mittwochs zwischen 13:30 und 17:00 Uhr, je eine Stunde.</p>
          <p>Wir spielen in der 99er-Sporthalle in Therwil, also bei jedem Wetter. Ist es länger schön, gehen wir nach draussen. Das erfährst du kurzfristig im WhatsApp-Chat deiner Gruppe.</p>
        </div>
      </section>

      <section className="zwei">
        <div>
          <h2>Formulare für Eltern</h2>
          <Ziel className="weiter" href="/anmeldungen/">
            Alle Formulare und PDF
          </Ziel>
        </div>
        <PdfListe pdf={[pdf.winter2027, pdf.schnuppern2026, pdf.sommer2026, pdf.camps2026]} />
      </section>

      <Frage titel="Will dein Kind spielen?">Schreib Hansi, wie alt dein Kind ist und ob es schon einmal gespielt hat.</Frage>
    </>
  );
}
