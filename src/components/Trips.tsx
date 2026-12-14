import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { nepal, nepalTours, templeTrips, temples, trips, tripsShort, type Trip } from "@/content/site";
import { TripAccordion } from "./TripParts";
import styles from "./Trips.module.css";

type Group = {
  id: string;
  label: string;
  short: string;
  trips: Trip[];
  notesTitle?: string;
  notes?: { title: string; text: string }[];
};

// The featured trip leads its list.
const around = [...trips].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

const groups: Group[] = [
  { id: "around", label: "Around VTR", short: tripsShort, trips: around },
  { id: "temples", label: "Temple days", short: temples.short, trips: templeTrips, notesTitle: "Good to know before temple days", notes: temples.notes },
  { id: "nepal", label: "Nepal by car", short: nepal.short, trips: nepalTours, notesTitle: "Before you cross into Nepal", notes: nepal.notes },
];

/** Which tab a link like #trip-pilgrim or the old #nepal anchor points to. */
function groupForHash(hash: string): string | null {
  const key = hash.replace(/^#/, "");
  if (groups.some((g) => g.id === key)) return key;
  const tripId = key.replace(/^trip-/, "");
  return groups.find((g) => g.trips.some((t) => t.id === tripId))?.id ?? null;
}

export function Trips() {
  const [active, setActive] = useState(groups[0]!.id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const sync = () => {
      const id = groupForHash(window.location.hash);
      if (!id) return;
      setActive(id);
      // The old section anchors no longer exist on the page, so bring the Trips section into view.
      // A trip inside a tab that was hidden at load couldn't be scrolled to, so do it once the tab shows.
      const target = groups.some((g) => `#${g.id}` === window.location.hash)
        ? "trips"
        : window.location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const to = e.key === "Home" ? 0 : e.key === "End" ? groups.length - 1 : step ? (i + step + groups.length) % groups.length : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(groups[to]!.id);
    tabRefs.current[to]?.focus();
  };

  return (
    <section id="trips" className={`section ${styles.section}`} aria-labelledby="trips-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="trips-title" className="section-title">
            Trips we&rsquo;ve put together
          </h2>
          <p className="section-lede">
            Pick one as a starting point. We adjust it to your dates and send the full price before you pay anything.
          </p>
        </div>

        <div role="tablist" aria-label="Kinds of trip" className={styles.tabs}>
          {groups.map((g, i) => {
            const selected = g.id === active;
            return (
              <button
                key={g.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${g.id}`}
                aria-selected={selected}
                aria-controls={`tabpanel-${g.id}`}
                tabIndex={selected ? 0 : -1}
                className={styles.tab}
                onClick={() => setActive(g.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {g.label}
                <span className={styles.tabCount}>{g.trips.length}</span>
              </button>
            );
          })}
        </div>

        {groups.map((g) => (
          <div
            key={g.id}
            role="tabpanel"
            id={`tabpanel-${g.id}`}
            aria-labelledby={`tab-${g.id}`}
            hidden={g.id !== active}
            className={styles.tabPanel}
          >
            <p className={styles.short}>{g.short}</p>
            <TripAccordion trips={g.trips} />
            {g.notes ? (
              <details className={styles.notes}>
                <summary>{g.notesTitle}</summary>
                <dl className={styles.noteList}>
                  {g.notes.map((n) => (
                    <div key={n.title}>
                      <dt>{n.title}</dt>
                      <dd>{n.text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
