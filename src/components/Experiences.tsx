import { experiences, tharuShare } from "@/content/site";
import { inr } from "@/lib/format";
import { Icon } from "./Icon";
import { SitePhoto } from "./SitePhoto";
import styles from "./Experiences.module.css";

export function Experiences() {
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

        <ul role="list" className={styles.grid}>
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
      </div>
    </section>
  );
}
