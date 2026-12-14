import { useCallback, useEffect, useRef, useState } from "react";
import { experiences, tharuShare } from "@/content/site";
import { inr } from "@/lib/format";
import { Icon } from "./Icon";
import { SitePhoto } from "./SitePhoto";
import styles from "./Experiences.module.css";

/** How long each card shows before the phone rail moves on. */
const AUTO_MS = 4500;
/** After a swipe, tap or key press, autoscroll waits this long before carrying on. */
const HOLD_MS = 9000;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll position at which card i sits at the rail's start edge. */
function cardLeft(rail: HTMLElement, i: number): number {
  const cards = rail.children as HTMLCollectionOf<HTMLElement>;
  return (cards[i]?.offsetLeft ?? 0) - (cards[0]?.offsetLeft ?? 0);
}

/**
 * Phone rail: dots that follow the swipe, and gentle autoscroll that loops. Autoscroll runs only
 * while the rail is a rail (phones), is on screen and the tab is visible; it waits while the
 * visitor is touching or using the keyboard in it, has a pause button (WCAG 2.2.2), and is off
 * for anyone who asks for reduced motion.
 */
function useRail(count: number) {
  const railRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const holdUntil = useRef(0);
  const inView = useRef(false);

  useEffect(() => {
    // Starts after hydration, so the static HTML and the first render agree.
    if (reducedMotion()) return;
    const id = requestAnimationFrame(() => setPlaying(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const go = useCallback((i: number) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollTo({ left: cardLeft(rail, i), behavior: reducedMotion() ? "auto" : "smooth" });
  }, []);

  // Which card is showing, from the scroll position.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let best = 0;
        for (let i = 1; i < count; i++) {
          if (Math.abs(cardLeft(rail, i) - rail.scrollLeft) < Math.abs(cardLeft(rail, best) - rail.scrollLeft)) best = i;
        }
        // At the far end the last card can't reach the start edge, so count it as showing.
        if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2) best = count - 1;
        setActive(best);
      });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  // Anything the visitor does in the rail holds autoscroll for a while.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const hold = () => {
      holdUntil.current = Date.now() + HOLD_MS;
    };
    const events = ["pointerdown", "touchstart", "wheel", "keydown", "focusin"] as const;
    events.forEach((e) => rail.addEventListener(e, hold, { passive: true }));
    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.6 },
    );
    io.observe(rail);
    return () => {
      events.forEach((e) => rail.removeEventListener(e, hold));
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      const rail = railRef.current;
      if (!rail || rail.scrollWidth <= rail.clientWidth + 1) return; // not a rail (tablet, desktop)
      if (!inView.current || document.hidden || Date.now() < holdUntil.current) return;
      if (rail.contains(document.activeElement)) return;
      const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      go(atEnd ? 0 : Math.min(active + 1, count - 1));
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [playing, active, count, go]);

  const jump = (i: number) => {
    holdUntil.current = Date.now() + HOLD_MS;
    go(i);
  };

  return { railRef, active, playing, setPlaying, jump };
}

export function Experiences() {
  const { railRef, active, playing, setPlaying, jump } = useRail(experiences.length);

  return (
    <section id="experiences" className="section" aria-labelledby="experiences-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="experiences-title" className="section-title">
            Enough to fill two unhurried days
          </h2>
          <div>
            <p className="section-lede">
              Most visitors come for a safari and leave the same afternoon. Stay a night and you get the river at dusk,
              a Tharu dinner and the forest at first light.
            </p>
            {tharuShare.amount ? (
              <p className={styles.share}>
                {inr(tharuShare.amount)} of every cultural evening goes directly to the performing group.
              </p>
            ) : null}
          </div>
        </div>

        <ul ref={railRef} role="list" className={styles.grid}>
          {experiences.map((x) => (
            <li key={x.id} className={styles.card}>
              {x.photo ? (
                <figure className={styles.frame}>
                  <SitePhoto
                    photo={x.photo}
                    className={styles.img}
                    sizes="(max-width: 640px) 84vw, (max-width: 1000px) 46vw, 400px"
                  />
                  <figcaption className={styles.caption}>{x.photo.place}</figcaption>
                </figure>
              ) : null}
              <div className={styles.body}>
                <h3 className={styles.name}>{x.name}</h3>
                <p className={styles.summary}>{x.summary}</p>
                <p className={styles.meta}>
                  {x.bestTime} · {x.duration}
                  {x.fromPrice !== null ? <span className="figures"> · from {inr(x.fromPrice)}</span> : null}
                </p>
                {x.link ? (
                  <a className={styles.link} href={x.link.href}>
                    {x.link.label}
                    <Icon name="arrow" size={16} />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        {/* Phones only (hidden by CSS on wider screens): where you are in the rail, and the autoscroll switch. */}
        <div className={styles.controls}>
          <div className={styles.dots} role="group" aria-label="Choose an experience">
            {experiences.map((x, i) => (
              <button
                key={x.id}
                type="button"
                className={styles.dot}
                aria-label={`${x.name}, ${i + 1} of ${experiences.length}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => jump(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.play}
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause automatic scrolling" : "Play automatic scrolling"}
          >
            <Icon name={playing ? "pause" : "play"} size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
