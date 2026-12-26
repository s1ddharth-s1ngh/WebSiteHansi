import { Orte, PdfListe } from "@/components/bausteine";
import { Ziel } from "@/components/ziel";
import { pdf } from "@/content/downloads";
import { MAIL, TEL, WHATSAPP } from "@/content/kontakt";

const angebote = [
  { titel: "Kids", text: "4 bis 7 Jahre: fangen, werfen und die ersten Bälle.", href: "/kids-juniors/#kids", bild: "kids", b: 884, h: 591, alt: "Ein Trainer übt mit einem Mädchen auf dem Sandplatz, dahinter wartet ein Junge mit Schläger." },
  { titel: "Junioren", text: "Technik, Taktik und Spiel, bis zum Wettkampf.", href: "/kids-juniors/#junioren", bild: "junioren", b: 1600, h: 1200, alt: "Magnus Norman und Hansi Dreifaldt mit neun Clubjunioren am Netz." },
  { titel: "Erwachsene", text: "Einzeln, zu zweit oder in der Gruppe.", href: "/tennisschule-kurse/", bild: "erwachsene", b: 935, h: 994, alt: "Hansi Dreifaldt beim Volley in einer Tennishalle." },
  { titel: "Seniors", text: "Interclub, Plauschturniere und viel zu lachen.", href: "/seniors/", bild: "seniors", b: 1183, h: 854, alt: "Hansi Dreifaldt und drei Teamkollegen in roten Jacken lachen auf dem Platz." },
];

export default function Start() {
  return (
    <>
      <section className="hero" id="start">
        <div className="platz" aria-hidden="true">
          <img className="foto" src="/img/hero-2400.webp" srcSet="/img/hero-1300.webp 1300w, /img/hero-2400.webp 2400w" sizes="(max-width: 560px) 178vw, 120vw" width="2400" height="1597" alt="" fetchPriority="high" />
          <svg className="schrift">
            <use href="#dreifaldt" />
          </svg>
          <img className="foto vorne" src="/img/hero-vorne-2400.webp" srcSet="/img/hero-vorne-1300.webp 1300w, /img/hero-vorne-2400.webp 2400w" sizes="(max-width: 560px) 178vw, 120vw" width="2400" height="1597" alt="" />
        </div>
        <h1>Tennis <br />kann jeder <br />lernen.</h1>
        <div className="einstieg">
          <p>Hansi Dreifaldt trainiert Kids, Junioren und Erwachsene im TC Leimental in Therwil. Seit 1986 in Basel und Umgebung.</p>
          <a className="knopf" href={WHATSAPP}>WhatsApp an Hansi</a>
          <a className="knopf linie" href="#winter">Wintertraining ab 4. Januar</a>
        </div>
      </section>

      <section className="zwei" id="winter">
        <h2>Das Wintertraining startet am 4.&nbsp;Januar.</h2>
        <div>
          <p className="gross">Bis zum 20. März 2027 spielen wir auf der Anlage des TC Leimental weiter. Nah, praktisch und ohne teure Hallenmiete.</p>
          <dl className="fakten">
            <div>
              <dt>Schon im Herbst dabei?</dt>
              <dd>Dann musst du dich nicht neu anmelden.</dd>
            </div>
            <div>
              <dt>Kids und Junioren</dt>
              <dd>Mittwochs zwischen 13:30 und 17:00 Uhr, eine Stunde lang, in der 99er-Sporthalle in Therwil. Bei schönem Wetter draussen.</dd>
            </div>
            <div>
              <dt>Und wenn es regnet?</dt>
              <dd>Du bezahlst nur die Trainings, die stattgefunden haben.</dd>
            </div>
          </dl>
          <a className="knopf gruen" href={pdf.winter2027.href} target="_blank" rel="noopener">
            Anmeldung Wintertraining (PDF)
          </a>
        </div>
      </section>

      <section className="gruenflaeche" id="training">
        <h2>Wo steigst du ein?</h2>
        <div className="feld angebote">
          {angebote.map((a) => (
            <Ziel key={a.titel} href={a.href}>
              <img src={`/img/${a.bild}.webp`} width={a.b} height={a.h} loading="lazy" alt={a.alt} className={a.bild} />
              <h3>{a.titel}</h3>
              <p>{a.text}</p>
            </Ziel>
          ))}
          <p className="gasse preis">
            <span>
              Einzellektion <b>99.–</b>
            </span>
            <span>
              Gruppe ab <b>225.–</b> für 9 Trainings
            </span>
            <Ziel href="/tennisschule-kurse/#preise">Alle Preise</Ziel>
          </p>
        </div>
      </section>

      <section className="zwei hell" id="pdf">
        <div>
          <h2>Zum Herunterladen</h2>
          <Ziel className="knopf gruen" href="/anmeldungen/">
            Alle Formulare und PDF
          </Ziel>
        </div>
        <PdfListe pdf={[pdf.winter2027, pdf.news, pdf.miami, pdf.kalender2026]} />
      </section>

      <section className="bild-text" id="hansi">
        <img src="/img/hansi.webp" width="681" height="580" loading="lazy" alt="Hansi Dreifaldt mit Schläger auf dem Sandplatz, hinter ihm ein rotes Holzhaus." />
        <div>
          <h2>Schwede, Schweizer, Tennislehrer</h2>
          <p className="gross">«Als Tennisschule und Förderer des Tennis ist mir die gesunde Entwicklung des Tennisspielers genauso wichtig wie die gesunde Entwicklung des Tennisclubs.»</p>
          <img className="unterschrift" src="/img/unterschrift.webp" width="900" height="338" loading="lazy" alt="Unterschrift von Hansi Dreifaldt" />
          <Ziel className="weiter" href="/ueber-uns/">
            Hansi und sein Team
          </Ziel>
        </div>
      </section>

      <section className="camps" id="camps">
        <img className="breit" src="/img/juniorengrill.webp" width="1024" height="768" loading="lazy" alt="Hansi Dreifaldt bei der Preisverleihung am Juniorengrill, umringt von Kindern mit Medaillen." />
        <div className="text">
          <h2>In den Ferien auf den Platz</h2>
          <p className="gross">Camps für Kids und Junioren in den Frühlings-, Sommer- und Herbstferien, jeweils am Vormittag von 9 bis 12 Uhr. Für Einsteiger und Geübte.</p>
          <h3>Juniorengrill</h3>
          <p>
            Am Nachmittag ein Turnier in sechs Kategorien für <span className="ganz">6- bis 14-Jährige</span>, am Abend Wurst und Salat mit den Eltern. Die Kinder lassen den Abend spielend ausklingen.
          </p>
          <p className="hinweis">
            Die Daten für 2027 folgen. <a href={WHATSAPP}>Frag Hansi per WhatsApp</a>, dann weisst du es zuerst.
          </p>
          <Ziel className="weiter" href="/events-turniere/">
            Alles über Camps und Events
          </Ziel>
        </div>
        <img className="schmal" src="/img/camp.webp" width="884" height="591" loading="lazy" alt="Kinder und Jugendliche beim gemeinsamen Mittagessen im Tenniscamp." />
      </section>

      <section className="kontakt" id="kontakt">
        <h2>Vorteil: du.</h2>
        <p className="gross">Eine Nachricht genügt. Hansi meldet sich und findet mit dir das passende Training.</p>
        <div className="wege">
          <a className="knopf" href={WHATSAPP}>
            WhatsApp an Hansi
          </a>
          <a className="weg-link" href={TEL}>
            079 322 26 26
          </a>
          <a className="weg-link" href={MAIL}>
            tshd@bluewin.ch
          </a>
        </div>
        <Orte />
      </section>
    </>
  );
}
