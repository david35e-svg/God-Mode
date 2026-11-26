"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Compass, ExternalLink, Layers, MapPin } from "lucide-react";
import { QuestMap } from "./QuestMap";
import { CLASSICS, COMING, OUT_NOW, PLATFORM_LABEL, type Game, type Platform } from "@/data/games";
import { DESTINATIONS, SPOTS, spotsFor } from "@/data/content";

gsap.registerPlugin(useGSAP);
const FILTERS: { id: Platform | "all"; label: string }[] = [
  { id: "all", label: "הכול" },
  { id: "pc", label: "PC" },
  { id: "ps5", label: "PS5" },
  { id: "xbox", label: "Xbox" },
  { id: "switch2", label: "Switch 2" },
];
const TICKER = [...OUT_NOW, ...COMING].map((g) => ({ t: g.name, c: g.accent }))
  .concat(CLASSICS.slice(0, 14).map((c, i) => ({ t: c, c: DESTINATIONS[i % DESTINATIONS.length].accent })));

function Card({ g, soon }: { g: Game; soon?: boolean }) {
  return (
    <li className="gcard" style={{ ["--c" as string]: g.accent }}>
      <span className="gcard-rail" aria-hidden />
      <div className="gcard-top">
        <span className="gcard-when num">{soon ? "בדרך" : "יצא"}</span>
        <ul className="gcard-plats">
          {g.platforms.map((p) => <li key={p} className="num">{PLATFORM_LABEL[p]}</li>)}
        </ul>
      </div>
      <h3 className="gcard-name"><bdi>{g.name}</bdi></h3>
      <p className="gcard-date num">{g.dateText}</p>
      <p className="gcard-note">{g.note}</p>
      <a className="gcard-src" href={g.sourceUrl} target="_blank" rel="noopener noreferrer">
        {g.sourceName} <ExternalLink aria-hidden size={13} />
      </a>
    </li>
  );
}

export function GameWall() {
  const [plat, setPlat] = useState<Platform | "all">("all");
  const root = useRef<HTMLDivElement>(null);
  const turn = useRef<HTMLElement>(null);
  const [turned, setTurned] = useState(false);


  const keep = (g: Game) => plat === "all" || g.platforms.includes(plat);
  const now = OUT_NOW.filter(keep);
  const soon = COMING.filter(keep);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo(".ticker", { opacity: 0 }, { opacity: 1, duration: .8, delay: 1.1 })
      .fromTo(".pitch-card", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, stagger: .09 }, "-=.3");
  }, { scope: root });

  useEffect(() => {
    const el = turn.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTurned(true); return; }
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setTurned(true), { threshold: .35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="start">
      <div className="aurora" aria-hidden>
        <i style={{ ["--c" as string]: "#FF3D7A" }} /><i style={{ ["--c" as string]: "#5B8CFF" }} />
        <i style={{ ["--c" as string]: "#00E0A4" }} /><i style={{ ["--c" as string]: "#FFD233" }} />
      </div>

      <QuestMap />

      <div className="ticker" aria-hidden>
        <div className="ticker-run">
          {[0, 1].map((pass) => (
            <ul key={pass}>
              {TICKER.map((x, i) => (
                <li key={`${pass}-${i}`} style={{ ["--c" as string]: x.c }}><bdi>{x.t}</bdi></li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="wrap start-sec" aria-labelledby="what">
        <h2 id="what" className="title-m">מה אנחנו עושים</h2>
        <ul className="pitch">
          <li className="pitch-card" style={{ ["--c" as string]: "#FF3D7A" }}>
            <MapPin aria-hidden size={26} />
            <h3>מוצאים את המקומות</h3>
            <p>לא רשימת אטרקציות. ארקיידים, חנויות רטרו וברים שגיימרים מחפשים, עם הקומה שאליה כדאי לעלות קודם ואיך בכלל מוצאים את הכניסה.</p>
          </li>
          <li className="pitch-card" style={{ ["--c" as string]: "#5B8CFF" }}>
            <Compass aria-hidden size={26} />
            <h3>מתכננים את הנסיעה</h3>
            <p>אומרים לנו מתי אתם פנויים ומה מעניין אתכם, ומקבלים יעד שמתאים לתאריכים, לכמה ימים ולמה שבאמת יש שם באותה עונה.</p>
          </li>
          <li className="pitch-card" style={{ ["--c" as string]: "#FFD233" }}>
            <Layers aria-hidden size={26} />
            <h3>קונים לפני שטסים</h3>
            <p>חנות הקלפים: מה שווה להביא מהבית, מה זול יותר שם, ומה כדאי שיהיה בתיק לפני שנכנסים לחנות ביפן.</p>
          </li>
        </ul>
      </section>

      <section className="wrap start-sec" aria-labelledby="out-now">
        <h2 id="out-now" className="title-m">ובזמן שאתם מתכננים</h2>
        <p className="sec-lead">לוח היציאות, כי בסוף כולנו באנו מאותו מקום. כל תאריך נושא את המקור שלו.</p>
        <div className="gfilter" role="group" aria-label="סינון לפי פלטפורמה">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className={f.id === plat ? "on" : ""}
              aria-pressed={f.id === plat} onClick={() => setPlat(f.id)}>{f.label}</button>
          ))}
        </div>
        {now.length || soon.length ? (
          <ul className="gcards">
            {now.map((g) => <Card key={g.id} g={g} />)}
            {soon.map((g) => <Card key={g.id} g={g} soon />)}
          </ul>
        ) : <p className="gempty">אין כותר לפלטפורמה הזאת בלוח הנוכחי.</p>}
      </section>

      <div className="gate">
      <section ref={turn} className={`turn${turned ? " on" : ""}`} aria-labelledby="turn-h">
        <div className="wrap">
          <p className="turn-small num">וזה ההבדל</p>
          <h2 id="turn-h" className="turn-h">כל אחד מהמשחקים האלה נגמר.<br /><b>המקומות שבנו אותם לא.</b></h2>
        </div>
      </section>

      <section className="wrap start-sec" aria-labelledby="worlds">
        <h2 id="worlds" className="title-m">שבעה עולמות אמיתיים</h2>
        <ul className="worlds">
          {DESTINATIONS.map((d, i) => (
            <li key={d.id} style={{ ["--c" as string]: d.accent }}>
              <Link href={`/destinations/${d.id}`}>
                <span className="w-n num">{String(i + 1).padStart(2, "0")}</span>
                <span className="w-name">{d.name}</span>
                <span className="w-country num">{d.country} · <bdi>{d.iata.toUpperCase()}</bdi></span>
                <span className="w-pitch">{d.pitch}</span>
                <span className="w-spots num">{spotsFor(d.id).length === 1 ? "מקום אחד" : `${spotsFor(d.id).length} מקומות`}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="start-cta big">
          <Link className="btn" href="/atlas">להיכנס לאטלס</Link>
          <Link className="btn ghost" href="/spots">כל המקומות</Link>
        </p>
      </section>
      </div>
    </div>
  );
}
