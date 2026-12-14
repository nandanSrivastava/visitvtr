import { photos, reach } from "@/content/site";
import { Icon } from "./Icon";
import { SitePhoto } from "./SitePhoto";
import styles from "./GettingHere.module.css";

export function GettingHere() {
  return (
    <section id="reach" className="section" aria-labelledby="reach-title">
      <div className={`wrap ${styles.layout}`}>
        <div>
          <h2 id="reach-title" className="section-title">
            Getting to Valmiki Nagar
          </h2>
          <p className="section-lede">
            It&rsquo;s in the far north-west of West Champaran, on the Nepal border. Tell us where you&rsquo;re starting
            from and we&rsquo;ll arrange the pickup.
          </p>
          <figure className={styles.figure}>
            <SitePhoto photo={photos.foothills} sizes="(max-width: 960px) 100vw, 40vw" className={styles.photo} />
            <figcaption>{photos.foothills.place}</figcaption>
          </figure>
        </div>
        <ul role="list" className={styles.list}>
          {reach.map((r) => (
            <li key={r.mode} className={styles.item}>
              <span className={styles.icon}>
                <Icon name={r.mode} />
              </span>
              <div>
                <h3 className={styles.title}>{r.title}</h3>
                <p className={styles.text}>{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
