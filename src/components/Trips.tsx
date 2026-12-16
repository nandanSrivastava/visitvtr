import { nepalNotes, trips } from "@/content/site";
import { TripAccordion } from "./TripParts";
import styles from "./Trips.module.css";

/** Our packages: one list. Deep links such as /#trip-vtr-two-day open that package. */
export function Trips() {
  return (
    <section id="trips" className={`section ${styles.section}`} aria-labelledby="trips-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="trips-title" className="section-title">
            Our packages
          </h2>
          <p className="section-lede">
            Pick one and tell us your dates. We confirm availability and the final price before you pay anything.
          </p>
        </div>

        <div className={styles.list}>
          <TripAccordion trips={trips} />
        </div>

        <details className={styles.notes}>
          <summary>Before you cross into Nepal</summary>
          <dl className={styles.noteList}>
            {nepalNotes.map((n) => (
              <div key={n.title}>
                <dt>{n.title}</dt>
                <dd>{n.text}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
