"use client";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LAND_PATH, MAP } from "@/data/world";
import { DESTINATIONS, EVENTS, ORIGIN, SPOTS, spotsFor } from "@/data/content";
import { arc, distanceKm, project } from "@/lib/geo";
import { useCountUp } from "@/lib/useCountUp";

gsap.registerPlugin(useGSAP);
const home = project(ORIGIN.lat, ORIGIN.lon);

/** הרמז לכל יעד הוא "איך מוצאים" של המקום הנדיר ביותר שאומת שם */
const CLUES = DESTINATIONS.map((d) => {
  const pool = spotsFor(d.id);
  const spot = [...pool].sort((a, b) => Number(b.checked) - Number(a.checked) || b.rarity - a.rarity)[0];
  return { id: d.id, spot, text: spot?.find ?? d.tip };
});

export function QuestMap() {
  const [sel, setSel] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLButtonElement | null)[]>([]);

  const d = DESTINATIONS[sel];
  const to = project(d.lat, d.lon);
  const clue = CLUES[sel];
  const km = useCountUp(distanceKm(ORIGIN, d));
  const cities = useCountUp(DESTINATIONS.length, 800);
  const spots = useCountUp(SPOTS.length, 1000);
  const events = useCountUp(EVENTS.length, 800);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo(".quest-kick", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .5 })
      .fromTo(".quest-h1 > span", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .8, stagger: .1 }, "-=.25")
      .fromTo(".quest-land", { opacity: 0 }, { opacity: 1, duration: .9 }, "-=.5")
      .fromTo(".qpin", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: .5, stagger: .07, ease: "back.out(2)" }, "-=.5")
      .fromTo(".quest-side > *", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .5, stagger: .07 }, "-=.6");
  }, { scope: root });

  // הקשת נמתחת מחדש בכל בחירה, כדי שהמסלול יורגש כטיסה
  useGSAP(() => {
    const path = root.current?.querySelector<SVGPathElement>(".quest-route");
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { path.style.strokeDashoffset = "0"; return; }
    gsap.fromTo(path, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: .9, ease: "power2.inOut" });
  }, { dependencies: [sel], scope: root });

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (sel + step + DESTINATIONS.length) % DESTINATIONS.length;
    setSel(n);
    chips.current[n]?.focus();
  };

  return (
    <section className="quest" ref={root} style={{ ["--c" as string]: d.accent }}>
      <div className="wrap quest-head">
        <p className="quest-kick num"><span />לוח המשימות<span /></p>
        <h1 className="quest-h1"><span>שבע ערים.</span> <span className="hot">רמז אחד</span> <span>לכל אחת.</span></h1>
        <p className="quest-sub">
          מדריך בעברית לגיימרים שיוצאים מישראל. בחרו עיר על המפה, קבלו את הרמז של המקום
          הנסתר שבה, והיכנסו לראות את השאר.
        </p>
      </div>

      <div className="quest-grid wrap">
        <div className="quest-mapbox">
          <svg viewBox={`0 2 ${MAP.width} 54`} className="quest-map" role="img"
            aria-label={`מפת העולם עם שבעה יעדים. היעד הנבחר: ${d.name}`}>
            <path className="quest-land" d={LAND_PATH} shapeRendering="crispEdges" />
            <path className="quest-route" d={arc(home, to)} />
            <g className="qhome">
              <circle cx={home.x} cy={home.y} />
              <text x={home.x} y={home.y - 3.4} textAnchor="middle">{ORIGIN.iata}</text>
            </g>
            {DESTINATIONS.map((x, i) => {
              const p = project(x.lat, x.lon);
              const on = i === sel;
              return (
                <g key={x.id} className={`qpin${on ? " on" : ""}`} style={{ ["--p" as string]: x.accent }}>
                  {on && <circle className="qpin-ring" cx={p.x} cy={p.y} />}
                  <circle className="qpin-dot" cx={p.x} cy={p.y} />
                  {/* רק היעד הנבחר נושא תווית, אחרת ערי אירופה דורסות זו את זו */}
                  {on && <text x={p.x} y={p.y - 5.4} textAnchor="middle">{x.iata.toUpperCase()}</text>}
                  <circle className="qpin-hit" cx={p.x} cy={p.y} onClick={() => setSel(i)} />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="qcities" role="radiogroup" aria-label="בחירת יעד" onKeyDown={onKey}>
            {DESTINATIONS.map((x, i) => (
              <button key={x.id} type="button" role="radio" aria-checked={i === sel}
                tabIndex={i === sel ? 0 : -1} className={i === sel ? "on" : ""}
                ref={(el) => { chips.current[i] = el; }} onClick={() => setSel(i)}
                style={{ ["--p" as string]: x.accent }}>{x.name}</button>
            ))}
        </div>

        <div className="quest-side" aria-live="polite">
          <div className="clue">
            <p className="clue-k num">רמז · {d.name}</p>
            <p className="clue-text">{clue.text}</p>
            {clue.spot && (
              <p className="clue-ans">
                <span className="num">המקום</span> <bdi>{clue.spot.name}</bdi>
                {!clue.spot.checked && <em> · לא אומת מול מקור רשמי</em>}
              </p>
            )}
            <Link className="clue-go" href={`/destinations/${d.id}`}>לפתוח את {d.name} ←</Link>
          </div>
          <dl className="quest-gauges">
            <div><dt>מתל אביב</dt><dd className="num">{km.toLocaleString("en-US")}<small>ק״מ</small></dd></div>
            <div><dt>ערים</dt><dd className="num">{String(cities).padStart(2, "0")}</dd></div>
            <div><dt>מקומות</dt><dd className="num">{String(spots).padStart(2, "0")}</dd></div>
            <div><dt>אירועים</dt><dd className="num">{String(events).padStart(2, "0")}</dd></div>
          </dl>
          <p className="start-cta">
            <Link className="btn" href="/atlas">קחו אותי פנימה</Link>
            <Link className="btn ghost" href="/spots">כל המקומות</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
