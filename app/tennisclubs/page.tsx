import type { Metadata } from "next";
import { Frage } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { KARTE_HALLE, KARTE_TCL, KARTE_VITIS } from "@/content/kontakt";

export const metadata: Metadata = {
  title: "TC Leimental",
  description: "Dreifaldt Tennis trainiert beim TC Leimental in Therwil, in der 99er-Sporthalle und im VITIS in Allschwil.",
};

export default function Clubs() {
  return (
    <>
      <Seitenkopf titel="TC Leimental" lage="translate(134 23) rotate(-14) scale(.34) translate(-118.85 -54.85)" ball={[165, 74]}>
        <p>Hier sind wir zu Hause: beim Tennisclub Leimental in Therwil.</p>
      </Seitenkopf>

      <section className="bild-text">
        <img src="/img/hansi.webp" width="681" height="580" alt="Hansi Dreifaldt mit Schläger auf dem Sandplatz, hinter ihm ein rotes Holzhaus." />
        <div>
          <h2>Seit über 14 Jahren in Therwil</h2>
          <p className="gross">Dreifaldt Tennis ist die Tennisschule des TC Leimental und betreut den Club vor Ort.</p>
          <p>Hier finden die Trainings, Camps und Turniere statt. Seit September 2022 spielen wir auch im Winter weiter, auf den Allwetterplätzen des Clubs.</p>
          <a className="knopf gruen" href={KARTE_TCL}>
            Birsmattstrasse 60 auf der Karte
          </a>
        </div>
      </section>

      <section className="zwei hell">
        <h2>Und wo wir sonst noch spielen</h2>
        <dl className="fakten">
          <div>
            <dt>99er-Sporthalle, Therwil</dt>
            <dd>
              Im Winter das Mittwochnachmittagstraining für Kids und Junioren, bei jedem Wetter.
              <br />
              <a href={KARTE_HALLE}>Karte öffnen</a>
            </dd>
          </div>
          <div>
            <dt>VITIS, Allschwil</dt>
            <dd>
              Hegenheimermattweg 121, 4123 Allschwil. Unser zweiter Standort für das Herbst- und Wintertraining.
              <br />
              <a href={KARTE_VITIS}>Karte öffnen</a>
            </dd>
          </div>
        </dl>
      </section>

      <Frage titel="Willst du vorbeischauen?">Schreib Hansi, wann du kommst. Dann weisst du, wer gerade auf dem Platz steht.</Frage>
    </>
  );
}
