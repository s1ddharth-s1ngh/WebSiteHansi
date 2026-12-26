# WebSiteHansi

Website der Tennisschule Dreifaldt Tennis (Next.js, statischer Export, Texte in Schweizer Hochdeutsch).

```
npm ci
npm run dev      # Entwicklung auf http://localhost:3000
npm run build    # erzeugt out/
npm run check    # prüft out/: Links, Bilder, PDF, gesperrte Inhalte
```

- Seiten: `app/<seite>/page.tsx`
- PDF: Datei in `public/files/` ablegen und in `content/downloads.ts` eintragen. Menü und PDF-Seite lesen von dort.
- Telefon, E-Mail, WhatsApp: `content/kontakt.ts`
- Die Seite steht auf `noindex` (`app/layout.tsx`). Vor dem Umzug auf die richtige Domain entfernen.
