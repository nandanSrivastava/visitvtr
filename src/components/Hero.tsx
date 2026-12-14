import { hero } from "@/content/site";
import { HeroLandscape } from "./HeroLandscape";
import { Icon } from "./Icon";
import { SitePhoto } from "./SitePhoto";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section
      className={`${styles.hero} ${hero.photo ? styles.withPhoto : ""} on-dark`}
      aria-labelledby="hero-title"
    >
      <div className={styles.art}>
        {hero.photo ? (
          <SitePhoto photo={hero.photo} sizes="100vw" className={styles.photo} priority />
        ) : (
          <HeroLandscape />
        )}
        <div className={styles.scrim} />
      </div>

      <div id="hero-sentinel" className={styles.sentinel} aria-hidden="true" />

      <div className={`wrap ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          {hero.headline}
        </h1>
        <p className={styles.sub}>{hero.sub}</p>
        <div className={styles.actions}>
          <a className="btn" href="#plan">
            <Icon name="whatsapp" />
            Plan my trip on WhatsApp
          </a>
          <a className="btn btn--ghost" href="#safari">
            Book a jungle safari
          </a>
        </div>
        <p className={styles.note}>Replies within 15 minutes, 7am to 10pm.</p>
      </div>

      {hero.photo ? (
        <p className={styles.caption}>
          {hero.photo.place}
        </p>
      ) : null}
    </section>
  );
}
