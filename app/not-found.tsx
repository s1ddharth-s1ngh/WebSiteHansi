import type { Metadata } from "next";
import { Seitenkopf } from "@/components/seitenkopf";
import { Ziel } from "@/components/ziel";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NotFound() {
  return (
    <>
      <Seitenkopf titel="Aus!" lage="translate(92 22) rotate(10) scale(1.6) translate(-237.7 -109.7)" ball={[247, 109]}>
        <p>Diese Seite gibt es nicht oder nicht mehr.</p>
      </Seitenkopf>
      <section>
        <Ziel className="knopf gruen" href="/">
          Zur Startseite
        </Ziel>
      </section>
    </>
  );
}
