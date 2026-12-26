"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from "react";
import { pdf } from "@/content/downloads";
import { KARTE_TCL, KARTE_VITIS, MAIL, TEL, TEL_BUERO, WHATSAPP } from "@/content/kontakt";
import { Ziel } from "./ziel";

type Punkt = { titel: string; text: string; href: string };
type Gruppe = { id: string; titel: string; punkte: Punkt[]; box: Punkt & { link: string } };

const menue: Gruppe[] = [
  {
    id: "tennisschule",
    titel: "Tennisschule",
    punkte: [
      { titel: "Kurse und Preise", text: "Einzeln, zu zweit, in der Gruppe", href: "/tennisschule-kurse/" },
      { titel: "Kids und Junioren", text: "Vom ersten Ball bis zum Turnier", href: "/kids-juniors/" },
      { titel: "Seniors", text: "Interclub, Plausch und Tipps", href: "/seniors/" },
      { titel: "MIAMI-Methode", text: "Hansis Weg für den Kopf", href: "/miami/" },
      { titel: "TC Leimental", text: "Wo wir trainieren", href: "/tennisclubs/" },
    ],
    box: {
      titel: "Wintertraining ab 4. Januar",
      text: "Einzellektion ab 66.–, Gruppe ab 225.– für 9 Trainings.",
      link: "Zu den Preisen",
      href: "/tennisschule-kurse/#preise",
    },
  },
  {
    id: "events",
    titel: "Events & Camps",
    punkte: [
      { titel: "Wintertraining", text: "4. Januar bis 20. März 2027", href: "/#winter" },
      { titel: "Feriencamps", text: "Frühling, Sommer und Herbst", href: "/events-turniere/#camps" },
      { titel: "Juniorengrill", text: "Turnier und Grillabend im Juni", href: "/events-turniere/#juniorengrill" },
      { titel: "Clubanlässe", text: "Turniere, Interclub, Casino Royale", href: "/events-turniere/#club" },
      { titel: "Jahreskalender 2026", text: "PDF, eine Seite", href: pdf.kalender2026.href },
    ],
    box: {
      titel: "Die Daten für 2027 folgen",
      text: "Frag Hansi, dann weisst du es zuerst.",
      link: "WhatsApp an Hansi",
      href: WHATSAPP,
    },
  },
  {
    id: "anmeldungen",
    titel: "Anmeldungen",
    punkte: [
      { titel: "Alle Formulare und PDF", text: `${Object.keys(pdf).length} Dokumente zum Herunterladen`, href: "/anmeldungen/" },
      { titel: "Wintertraining 2027", text: "PDF mit Anmeldeformular", href: pdf.winter2027.href },
      { titel: "So meldest du dich an", text: "Ausfüllen, fotografieren, schicken", href: "/anmeldungen/#so-gehts" },
      { titel: "Archiv 2026", text: "Kurse, Camps und Events", href: "/anmeldungen/#archiv" },
    ],
    box: {
      titel: "Am einfachsten per WhatsApp",
      text: "Formular fotografieren und an 079 322 26 26 schicken.",
      link: "WhatsApp öffnen",
      href: WHATSAPP,
    },
  },
  {
    id: "ueber-uns",
    titel: "Über uns",
    punkte: [
      { titel: "Hansi und sein Team", text: "Wer dich trainiert", href: "/ueber-uns/#team" },
      { titel: "Philosophie", text: "Tennis kann jeder lernen", href: "/ueber-uns/#philosophie" },
      { titel: "Geschichte", text: "Seit 1986 in Basel und Umgebung", href: "/ueber-uns/#geschichte" },
      { titel: "Willkommen", text: "Hansi über seine Tennisschule", href: "/ueber-uns/" },
    ],
    box: {
      titel: "News and Views",
      text: "Hansis Brief vom Oktober 2026.",
      link: "PDF lesen",
      href: pdf.news.href,
    },
  },
  {
    id: "kontakt",
    titel: "Kontakt",
    punkte: [
      { titel: "WhatsApp", text: "Direkt an Hansi", href: WHATSAPP },
      { titel: "079 322 26 26", text: "Hansi, Training und Anmeldung", href: TEL },
      { titel: "tshd@bluewin.ch", text: "Für Scans und längere Fragen", href: MAIL },
      { titel: "079 291 91 48", text: "Francesca, Büro und Rechnungen", href: TEL_BUERO },
      { titel: "TC Leimental", text: "Birsmattstrasse 60, Therwil", href: KARTE_TCL },
      { titel: "VITIS", text: "Hegenheimermattweg 121, Allschwil", href: KARTE_VITIS },
    ],
    box: {
      titel: "Montag bis Freitag, 8 bis 20 Uhr",
      text: "Zu diesen Zeiten sind wir für dich erreichbar.",
      link: "Alle Kontakte",
      href: "/kontaktieren-sie-uns/",
    },
  },
];

const BREIT = "(min-width: 1201px)";

export function Kopf() {
  const pfad = usePathname().replace(/\/?$/, "/");
  const [offen, setOffen] = useState<string | null>(null);
  const [mobil, setMobil] = useState(false);
  const [fest, setFest] = useState(false);
  const kopf = useRef<HTMLElement>(null);
  const uhr = useRef(0);
  const perMaus = useRef(false);

  const zu = () => {
    clearTimeout(uhr.current);
    setOffen(null);
    setMobil(false);
  };

  useEffect(() => {
    const rollen = () => setFest(scrollY > 40);
    rollen();
    addEventListener("scroll", rollen, { passive: true });
    return () => removeEventListener("scroll", rollen);
  }, []);

  useEffect(() => {
    if (!offen && !mobil) return;
    const taste = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const knopf = kopf.current?.querySelector<HTMLElement>(mobil ? ".menue-knopf" : `[aria-controls="menue-${offen}"]`);
      if (kopf.current?.contains(document.activeElement)) knopf?.focus();
      zu();
    };
    const daneben = (e: Event) => {
      if (!kopf.current?.contains(e.target as Node)) zu();
    };
    document.addEventListener("keydown", taste);
    document.addEventListener("pointerdown", daneben);
    return () => {
      document.removeEventListener("keydown", taste);
      document.removeEventListener("pointerdown", daneben);
    };
  }, [offen, mobil]);

  // Maus: kurz warten, damit ein schräger Weg ins Feld nicht das Nachbarmenü öffnet
  const maus = (e: PointerEvent, id: string | null) => {
    if (e.pointerType !== "mouse" || !matchMedia(BREIT).matches) return;
    clearTimeout(uhr.current);
    if (id === null && !perMaus.current) return;
    uhr.current = window.setTimeout(() => {
      perMaus.current = id !== null;
      setOffen(id);
    }, id === null ? 300 : 140);
  };

  const klick = (id: string) => {
    clearTimeout(uhr.current);
    // Was die Maus eben geöffnet hat, schliesst der Klick nicht gleich wieder
    setOffen(offen === id && !perMaus.current ? null : id);
    perMaus.current = false;
  };

  const linkGewaehlt = (e: MouseEvent) => {
    if ((e.target as Element).closest("a")) zu();
  };

  const fokusWeg = (e: FocusEvent) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) zu();
  };

  return (
    <header
      ref={kopf}
      className={`kopf${fest || offen || mobil ? " fest" : ""}${mobil ? " mobil" : ""}`}
      onClick={linkGewaehlt}
      onBlur={fokusWeg}
      onPointerEnter={() => clearTimeout(uhr.current)}
      onPointerLeave={(e) => maus(e, null)}
    >
      <Ziel className="marke" href="/" aria-label="Dreifaldt Tennis, zur Startseite">
        <img src="/img/wappen-hell.svg" width="47" height="54" alt="" />
        <svg aria-hidden="true">
          <use href="#dreifaldt-tennis" />
        </svg>
      </Ziel>
      <nav id="hauptmenue" aria-label="Hauptmenü">
        <ul className="haupt">
          {menue.map((g) => {
            const hier = pfad !== "/" && [...g.punkte, g.box].some((p) => p.href === pfad);
            return (
              <li key={g.id}>
                <button
                  type="button"
                  className={hier ? "hier" : undefined}
                  aria-expanded={offen === g.id}
                  aria-controls={`menue-${g.id}`}
                  onClick={() => klick(g.id)}
                  onPointerEnter={(e) => maus(e, g.id)}
                >
                  {g.titel}
                </button>
                <div className="flaeche" id={`menue-${g.id}`} hidden={offen !== g.id}>
                  <ul className="felder" data-anzahl={g.punkte.length}>
                    {g.punkte.map((p) => (
                      <li key={p.titel}>
                        <Ziel href={p.href} aria-current={p.href === pfad ? "page" : undefined}>
                          <b>{p.titel}</b>
                          <span>{p.text}</span>
                        </Ziel>
                      </li>
                    ))}
                  </ul>
                  <div className="tafel">
                    <p className="tafel-titel">{g.box.titel}</p>
                    <p>{g.box.text}</p>
                    <Ziel className="knopf" href={g.box.href}>
                      {g.box.link}
                    </Ziel>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>
      <a className="tel" href={TEL}>
        079 322 26 26
      </a>
      <button
        type="button"
        className="menue-knopf"
        aria-expanded={mobil}
        aria-controls="hauptmenue"
        onClick={() => {
          setMobil(!mobil);
          setOffen(null);
        }}
      >
        {mobil ? "Schliessen" : "Menü"}
      </button>
    </header>
  );
}
