import { statSync } from "node:fs";
import { join } from "node:path";
import type { Download } from "@/content/downloads";
import { KARTE_TCL, KARTE_VITIS, TEL, TEL_BUERO, WHATSAPP } from "@/content/kontakt";

const groesse = (href: string) => {
  const kb = statSync(join(process.cwd(), "public", href)).size / 1024;
  return kb < 1000 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`;
};

export function PdfListe({ pdf }: { pdf: Download[] }) {
  return (
    <ul className="pdf-liste">
      {pdf.map((d) => (
        <li key={d.href}>
          <a href={d.href} target="_blank" rel="noopener">
            <b>{d.titel}</b>
            <span>{d.text}</span>
            <i>PDF, {groesse(d.href)}</i>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Orte() {
  return (
    <div className="orte">
      <address>
        <h3>TC Leimental</h3>
        Birsmattstrasse 60
        <br />
        4106 Therwil
        <br />
        <a href={KARTE_TCL}>Karte öffnen</a>
      </address>
      <address>
        <h3>VITIS</h3>
        Hegenheimermattweg 121
        <br />
        4123 Allschwil
        <br />
        <a href={KARTE_VITIS}>Karte öffnen</a>
      </address>
      <address>
        <h3>Büro</h3>
        Francesca Cerisola
        <br />
        Hüsliackerweg 10, 4105 Biel-Benken
        <br />
        <a href={TEL_BUERO}>079 291 91 48</a>
      </address>
    </div>
  );
}

export function Frage({ titel, children }: { titel: string; children: string }) {
  return (
    <section className="frage">
      <h2>{titel}</h2>
      <div>
        <p className="gross">{children}</p>
        <div className="wege">
          <a className="knopf" href={WHATSAPP}>
            WhatsApp an Hansi
          </a>
          <a className="weg-link" href={TEL}>
            079 322 26 26
          </a>
        </div>
      </div>
    </section>
  );
}
