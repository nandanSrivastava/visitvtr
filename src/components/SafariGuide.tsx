import { facts, photos } from "@/content/site";
import { formatDate } from "@/lib/format";
import { safariMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import { SitePhoto } from "./SitePhoto";
import styles from "./SafariGuide.module.css";

export function SafariGuide() {
  return (
    <section id="safari" className={`section ${styles.section} on-dark`} aria-labelledby="safari-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="safari-title" className="section-title">
            Your jungle safari, booked for you.
          </h2>
          <p className="section-lede">
            Tell us your dates and we book your permit on the official VTR website, in your name, at the gate and slot that
            suit you, then plan the rest of your trip around it.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.steps}>
            <h3 className={styles.blockTitle}>How it works</h3>
            <ol role="list">
              {facts.bookingSteps.map((step, i) => (
                <li key={step}>
                  <span className={styles.stepNo} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <a className="btn" href={waLink(safariMessage)} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              Ask us to book your safari
            </a>
          </div>

          <div className={styles.side}>
            <figure className={styles.figure}>
              <SitePhoto
                photo={photos.safariTrack}
                sizes="(max-width: 960px) 100vw, 55vw"
                className={styles.photo}
              />
              <figcaption>{photos.safariTrack.place}</figcaption>
            </figure>
            <dl className={styles.facts}>
              <div>
                <dt>Slots</dt>
                <dd>
                  {facts.slots.map((s) => (
                    <span key={s.label} className={styles.slot}>
                      {s.label}: <span className="figures">{s.times.join(" or ")}</span>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Gates</dt>
                <dd>{facts.gates.join(", ")}</dd>
              </div>
              <div>
                <dt>Jeeps</dt>
                <dd>{facts.rules.join(" ")}</dd>
              </div>
            </dl>
            <p className={styles.verified}>
              Checked against official pages on{" "}
              <time dateTime={facts.lastVerified}>{formatDate(facts.lastVerified)}</time>. The forest department sets the
              slots and rules; we confirm them when we book.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
