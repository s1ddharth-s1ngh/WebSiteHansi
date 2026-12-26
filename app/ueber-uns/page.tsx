import type { Metadata } from "next";
import { Frage } from "@/components/bausteine";
import { Seitenkopf } from "@/components/seitenkopf";
import { Ziel } from "@/components/ziel";
import { pdf } from "@/content/downloads";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Hansi Dreifaldt, sein Team, seine Philosophie und die Geschichte der Tennisschule seit 1986.",
};

export default function UeberUns() {
  return (
    <>
      <Seitenkopf titel="Über uns" lage="translate(104 24) rotate(-24) scale(3) translate(-54.85 -54.85)" ball={[62, 54.6]}>
        <p>Eine Tennisschule, eine Familie, ein Club. Seit 1986.</p>
      </Seitenkopf>

      <section className="bild-text">
        <img src="/img/hansi-francesca.webp" width="1024" height="768" alt="Hansi Dreifaldt und seine Frau Francesca Cerisola lachen vor einem See." />
        <div>
          <h2>Willkommen bei meiner Tennisschule</h2>
          <p className="gross">Es ist ein grosses Privileg, über längere Zeit in einem Gebiet wirken zu dürfen.</p>
          <p>Wir durften viele Tennisspielerinnen und Tennisspieler in der Region aufbauen, trainieren und kennenlernen. Man wächst mit seinem Umfeld und formt es zum Teil auch mit. Man wird älter und lernt die Nachkommen der früheren Schüler kennen.</p>
          <p>Mittlerweile wohne ich mit meiner Familie in Biel-Benken im schönen Leimental. Auch meine Frau Francesca und unsere drei Kinder spielen im TC Leimental.</p>
          <img className="unterschrift" src="/img/unterschrift.webp" width="900" height="338" loading="lazy" alt="Unterschrift von Hansi Dreifaldt" />
        </div>
      </section>

      <section className="team hell" id="team">
        <h2>Das Team</h2>
        <article>
          <img src="/img/hansi-portrait.webp" width="1080" height="1350" loading="lazy" alt="Hansi Dreifaldt im weissen Poloshirt mit einem Tennisball in der Hand." style={{ objectPosition: "50% 20%" }} />
          <h3>Hansi Dreifaldt</h3>
          <p>Leiter der Tennisschule und vollamtlicher Tennislehrer. Schwede und Schweizer.</p>
        </article>
        <article>
          <img src="/img/francesca.webp" width="440" height="550" loading="lazy" alt="Francesca Cerisola lächelt, im Hintergrund ein See." />
          <h3>Francesca Cerisola</h3>
          <p>Administration und Rechnungswesen.</p>
        </article>
        <article>
          <img src="/img/dmitriy.webp" width="360" height="360" loading="lazy" alt="Dmitriy Koch mit weisser Mütze" />
          <h3>Dmitriy Koch</h3>
          <p>Vollamtlicher Tennislehrer, seit 2025 wieder dabei.</p>
        </article>
        <article className="ohne">
          <h3>Assistenztrainer</h3>
          <p>Mehrere Assistenztrainerinnen und Assistenztrainer helfen bei den Kids und Junioren mit.</p>
        </article>
      </section>

      <section className="zitat" id="philosophie">
        <blockquote>Tennis ist technisch sehr anspruchsvoll. Aber jeder kann es mit seinen Möglichkeiten lernen und lange viel Spass damit haben.</blockquote>
        <p className="gross">Wir haben uns dem Breitensport verschrieben. Wir lehren und leben diesen wunderbaren Sport. Wichtig ist nur, dass man’s tut.</p>
      </section>

      <section className="zwei" id="geschichte">
        <div>
          <h2>Seit 1986</h2>
          <p className="gross">Die Tennisschule hat die Tennisszene im Leimental mitgeprägt.</p>
          <Ziel className="weiter" href={pdf.news.href}>
            Was gerade läuft: News and Views (PDF)
          </Ziel>
        </div>
        <dl className="fakten">
          <div>
            <dt>1986</dt>
            <dd>Die Tennisschule startet in Basel und Umgebung.</dd>
          </div>
          <div>
            <dt>Seit über 14 Jahren</dt>
            <dd>Zu Hause beim TC Leimental in Therwil.</dd>
          </div>
          <div>
            <dt>2021</dt>
            <dd>Erste Wintertrainings für Kinder in der 99er-Sporthalle in Therwil.</dd>
          </div>
          <div>
            <dt>September 2022</dt>
            <dd>Das Wintertraining findet neu auch auf den Allwetterplätzen des TC Leimental statt.</dd>
          </div>
          <div>
            <dt>2025</dt>
            <dd>Dmitriy Koch ist wieder dabei.</dd>
          </div>
        </dl>
      </section>

      <Frage titel="Lernen wir uns kennen?">Eine Nachricht genügt. Hansi freut sich auf dich.</Frage>
    </>
  );
}
