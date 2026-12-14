import { place } from "@/content/site";
import { SitePhoto } from "./SitePhoto";
import styles from "./Place.module.css";

/** Five photos of the valley, laid out as one composed spread rather than a uniform grid. */
const sizes = [
  "(max-width: 760px) 100vw, 58vw",
  "(max-width: 760px) 50vw, 40vw",
  "(max-width: 760px) 50vw, 33vw",
  "(max-width: 760px) 50vw, 33vw",
  "(max-width: 760px) 100vw, 33vw",
];

export function Place() {
  return (
    <section id="place" className={`section ${styles.section}`} aria-labelledby="place-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="place-title" className="section-title">
            {place.title}
          </h2>
          <p className="section-lede">{place.lede}</p>
        </div>

        <ul role="list" className={styles.mosaic}>
          {place.photos.map((photo, i) => (
            <li key={photo.src} className={styles.tile}>
              <figure>
                <SitePhoto photo={photo} sizes={sizes[i] ?? "33vw"} className={styles.img} />
                <figcaption className={styles.caption}>{photo.place}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
