import type { Metadata } from "next";
import { Frage, PdfListe } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { Ziel } from "@/components/ziel";
import { pdf } from "@/content/downloads";
import { MAIL, WHATSAPP } from "@/content/kontakt";

export const metadata: Metadata = {
  title: "Kurse und Preise",
  description: "Einzellektionen, Lektionen zu zweit und Gruppentrainings bei Dreifaldt Tennis in Therwil, mit allen Preisen für den Winter 2027.",
};

export default function Kurse() {
  return (
    <>
      <Seitenkopf titel="Kurse und Preise" lage="translate(118 20) rotate(-12) scale(2.3) translate(-54.85 -54.85)" ball={[54.85, 66]}>
        <p>Unser Motto: Tennis kann jeder lernen! Und jeder soll Spass dabei haben.</p>
      </Seitenkopf>

      <section className="zwei">
        <h2>Du sagst, was du suchst</h2>
        <div>
          <p className="gross">Und wenn du es noch nicht weisst, zeigen wir dir die Grundbegriffe von Schlag, Bewegung und Spiel und üben sie mit dir.</p>
          <dl className="fakten">
            <div>
              <dt>Einzeln</dt>
              <dd>Nur du und dein Trainer. Buchbar von Mal zu Mal.</dd>
            </div>
            <div>
              <dt>Zu zweit</dt>
              <dd>Ihr teilt euch die Lektion und die Kosten. Auch das geht von Mal zu Mal.</dd>
            </div>
            <div>
              <dt>In der Gruppe</dt>
              <dd>3 bis 8 Personen, einmal pro Woche über eine ganze Trainingsperiode.</dd>
            </div>
            <div>
              <dt>Kids und Junioren</dt>
              <dd>
                Eigene Gruppen, Schnupperkurse und Camps. <Ziel href="/kids-juniors/">Mehr für Kids und Junioren</Ziel>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="gruenflaeche" id="preise">
        <div className="titel">
          <h2>Was kostet das?</h2>
          <p>Preise im Winter 2027, in Franken pro Person.</p>
        </div>
        <div className="feld preisfeld">
          <p className="gasse oben">Einzeln buchbar, von Mal zu Mal</p>
          <p className="gasse oben rechts">Gruppe, 9 Trainings vom 4. Januar bis 20. März</p>
          <div className="box a">
            <h3>Einzellektion</h3>
            <p>
              <b>99.–</b> 60 Minuten
            </p>
            <p>
              <b>66.–</b> 40 Minuten
            </p>
          </div>
          <div className="box b">
            <h3>Lektion zu zweit</h3>
            <p>
              <b>50.–</b> 60 Minuten
            </p>
            <p>
              <b>35.–</b> 40 Minuten
            </p>
          </div>
          {[
            ["c", "3 bis 4 Personen", "35.–", "315.–"],
            ["d", "5 bis 6 Personen", "29.–", "261.–"],
            ["e", "7 bis 8 Personen", "25.–", "225.–"],
          ].map(([feld, personen, stunde, preis]) => (
            <div key={feld} className={`box ${feld} rechts`}>
              <h3>
                {personen} <small>{stunde} pro Stunde</small>
              </h3>
              <p>
                <b>{preis}</b>
              </p>
            </div>
          ))}
          <p className="gasse unten">Die Rechnung für die Gruppe kommt am Ende der Periode. Ausgefallene Trainings werden abgezogen. In den Schulferien finden keine Kurse statt.</p>
        </div>
      </section>

      <section className="bild-text">
        <figure>
          <img src="/img/junioren.webp" width="1600" height="1200" loading="lazy" alt="Magnus Norman und Hansi Dreifaldt mit neun Clubjunioren am Netz." />
          <figcaption>Zwei Schweden an einem Sommerabend mit Clubjunioren: Magnus Norman, einst die Nummer 2 der Welt und Trainer von Stan Wawrinka, und Hansi Dreifaldt.</figcaption>
        </figure>
        <div>
          <h2>Wettkampf und Mannschaft</h2>
          <dl className="fakten">
            <div>
              <dt>Gruppe</dt>
              <dd>3 bis 8 Trainingsplätze. Zwei oder mehrere können sich einen Platz teilen.</dd>
            </div>
            <div>
              <dt>Jeder zahlt für sich</dt>
              <dd>Am Ende gibt es eine Rechnung nach Anzahl der Trainings, zu den Stundentarifen der Gruppen.</dd>
            </div>
            <div>
              <dt>Einer zahlt für alle</dt>
              <dd>Im Sommer 2026 kostete das 1’200.– für 10 oder 840.– für 7 Trainings.</dd>
            </div>
            <div>
              <dt>Anmeldung</dt>
              <dd>
                Alle melden sich selbst bei Hansi, per <a href={WHATSAPP}>WhatsApp</a> oder <a href={MAIL}>E-Mail</a>.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="zwei hell">
        <div>
          <h2>Formulare</h2>
          <p>Ausfüllen, fotografieren und an Hansi schicken.</p>
          <Ziel className="weiter" href="/anmeldungen/">
            Alle Formulare und PDF
          </Ziel>
        </div>
        <PdfListe pdf={[pdf.winter2027, pdf.sommer2026, pdf.herbst2026]} />
      </section>

      <Frage titel="Welcher Kurs passt zu dir?">Schreib Hansi kurz, wie lange du schon spielst und wann du Zeit hast.</Frage>
    </>
  );
}
