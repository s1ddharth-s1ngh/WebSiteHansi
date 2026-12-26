// Prüft den Export in out/: interne Links, Anker, Bilder, PDF und gesperrte Inhalte. Nutzung: npm run build && npm run check
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";

const OUT = new URL("../out/", import.meta.url);
// Keine Resultate und keine Gegner auf der Seite (Entscheid Dezember 2026)
const GESPERRT = /Finale|gewann|gewonnen|besiegt|sieger|Weltmeister|\b[0-7]\s?[:–-]\s?[0-7]\b(?!\d)/i;

const seiten = readdirSync(OUT, { recursive: true }).map((f) => f.replaceAll("\\", "/")).filter((f) => f.endsWith(".html"));
const lesen = (f) => readFileSync(new URL(f, OUT), "utf8");
const fehler = [];

for (const seite of seiten) {
  const html = lesen(seite);
  const text = html.replace(/<(script|style|symbol)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  const treffer = text.match(GESPERRT);
  if (treffer) fehler.push(`${seite}: gesperrter Inhalt «${treffer[0]}»`);
  if ((html.match(/<h1/g) ?? []).length !== 1) fehler.push(`${seite}: nicht genau eine h1`);

  const ziele = [...html.matchAll(/ (?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const satz of html.matchAll(/ srcset="([^"]+)"/gi)) ziele.push(...satz[1].split(",").map((s) => s.trim().split(" ")[0]));
  for (const ziel of new Set(ziele)) {
    if (/^(https?:|tel:|mailto:|#dreifaldt)/.test(ziel)) continue;
    const [pfad, anker] = ziel.split("?")[0].split("#");
    let datei = pfad ? decodeURI(pfad).slice(1) : seite;
    if (datei === "" || datei.endsWith("/")) datei += "index.html";
    const ort = new URL(datei, OUT);
    if (!existsSync(ort)) fehler.push(`${seite}: ${ziel} fehlt`);
    else if (statSync(ort).isDirectory()) fehler.push(`${seite}: ${ziel} ohne Schrägstrich am Ende`);
    else if (anker && !lesen(datei).includes(`id="${anker}"`)) fehler.push(`${seite}: Anker ${ziel} fehlt`);
  }
}

const pdfs = readdirSync(new URL("files/", OUT));
const liste = lesen("anmeldungen/index.html").split("<main")[1];
for (const pdf of pdfs) if (!liste.includes(`/files/${pdf}`)) fehler.push(`anmeldungen: ${pdf} nicht verlinkt`);

console.log(fehler.length ? fehler.join("\n") : `OK: ${seiten.length} Seiten, ${pdfs.length} PDF`);
process.exit(fehler.length ? 1 : 0);
