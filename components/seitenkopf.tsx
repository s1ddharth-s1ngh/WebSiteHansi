import type { ReactNode } from "react";

/**
 * Kopf der Unterseiten: ein Tennisplatz von oben in echten Massen (1 Einheit = 10 cm).
 * `lage` dreht und schiebt den Platz, damit jede Seite einen anderen Ausschnitt zeigt; `ball` sind Platzkoordinaten.
 */
export function Seitenkopf({ titel, lage, ball, children }: { titel: ReactNode; lage: string; ball: [number, number]; children: ReactNode }) {
  return (
    <div className="seitenkopf">
      <svg viewBox="0 0 160 62" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
        <g transform={lage}>
          <rect width="237.7" height="109.7" />
          <path className="linien" d="M0 0H237.7V109.7H0ZM0 13.7H237.7M0 96H237.7M54.85 13.7V96M182.85 13.7V96M54.85 54.85H182.85M0 54.85h2.4M237.7 54.85h-2.4" />
          <path className="netz" d="M118.85-9V118.7" />
          <g transform={`translate(${ball[0]} ${ball[1]})`}>
            <g className="ball">
              <ellipse className="schatten" cx="1.3" cy="1.5" rx="1.9" ry="1.6" />
              <circle r="1.8" />
              <path d="M-1.5-.95Q.3-.4-.2 1.75" />
            </g>
          </g>
        </g>
      </svg>
      <div className="wort">
        <h1>{titel}</h1>
        <div className="gross">{children}</div>
      </div>
    </div>
  );
}
