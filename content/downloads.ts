export type Download = { href: string; titel: string; text: string; gruppe: "aktuell" | "lesen" | "kurse" | "camps" };

// Einzige Liste aller PDF: Menü, Startseite und Anmeldungen lesen von hier.
const liste = {
  winter2027: {
    href: "/files/wintertraining-2027.pdf",
    titel: "Wintertraining 2027",
    text: "Preise, Zeiten und Anmeldeformular. 4. Januar bis 20. März 2027.",
    gruppe: "aktuell",
  },
  news: {
    href: "/files/news-and-views-oktober-2026.pdf",
    titel: "News and Views",
    text: "Hansis Brief an alle Tennisfreunde im Leimental, Oktober 2026.",
    gruppe: "aktuell",
  },
  miami: {
    href: "/files/miami-methode.pdf",
    titel: "MIAMI-Methode",
    text: "Hansis Text über den Kopf im Tennis, 15 Seiten.",
    gruppe: "lesen",
  },
  tipp: {
    href: "/files/tipp-des-monats-mentalratgeber.pdf",
    titel: "Tipp des Monats",
    text: "Ein kleiner Mentalratgeber: Orientiere dich nach vorne.",
    gruppe: "lesen",
  },
  sommer2026: {
    href: "/files/sommertraining-2026.pdf",
    titel: "Sommertraining 2026",
    text: "Kostenübersicht der Kurse, Mannschaftstraining und Anmeldeformular.",
    gruppe: "kurse",
  },
  herbst2026: {
    href: "/files/herbsttraining-2026.pdf",
    titel: "Herbsttraining 2026",
    text: "Anmeldeflyer, 12. Oktober bis 19. Dezember 2026.",
    gruppe: "kurse",
  },
  winter2026: {
    href: "/files/wintertraining-2026.pdf",
    titel: "Wintertraining 2026",
    text: "Anmeldeformular, 5. Januar bis 27. März 2026.",
    gruppe: "kurse",
  },
  schnuppern2026: {
    href: "/files/kids-schnupperkurs-2026.pdf",
    titel: "Kids-Schnupperkurs 2026",
    text: "Fünf Donnerstage für 4- bis 7-Jährige, mit Anmeldeformular.",
    gruppe: "kurse",
  },
  camps2026: {
    href: "/files/feriencamps-anmeldung-2026.pdf",
    titel: "Feriencamps 2026",
    text: "Alle Wochen im Frühling, Sommer und Herbst, mit Anmeldeformular.",
    gruppe: "camps",
  },
  campinfos: {
    href: "/files/campinfos-2025.pdf",
    titel: "Campinfos 2025",
    text: "Zeiten, Preise und Zahlung.",
    gruppe: "camps",
  },
  sommercamp2026: {
    href: "/files/sommercampflyer-2026.pdf",
    titel: "Sommercamp-Flyer 2026",
    text: "Der Flyer zum Weitergeben oder Aufhängen.",
    gruppe: "camps",
  },
  grill2026: {
    href: "/files/juniorengrill-2026.pdf",
    titel: "Juniorengrill 2026",
    text: "Programm, Kosten und Anmeldetalon vom 10. Juni 2026.",
    gruppe: "camps",
  },
  casino2026: {
    href: "/files/casino-royale-2026.pdf",
    titel: "Casino Royale 2026",
    text: "Gulasch und Pokerabend im Clubhaus, 21. November 2026.",
    gruppe: "camps",
  },
  kalender2026: {
    href: "/files/jahreskalender-2026.pdf",
    titel: "Jahreskalender 2026",
    text: "Das ganze Tennisjahr auf einer Seite: Trainings, Ferien, Camps.",
    gruppe: "camps",
  },
} satisfies Record<string, Download>;

export const pdf: Record<keyof typeof liste, Download> = liste;
export const inGruppe = (gruppe: Download["gruppe"]) => Object.values(pdf).filter((d) => d.gruppe === gruppe);
