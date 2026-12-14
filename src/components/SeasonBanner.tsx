import { facts, season } from "@/content/site";
import { formatDate } from "@/lib/format";
import styles from "./SeasonBanner.module.css";

const label = { open: "Open", "closing-soon": "Closing soon", closed: "Closed" } as const;

export function SeasonBanner() {
  const message =
    season.status === "closed" && season.reopens
      ? `VTR is closed for the monsoon. Expected to reopen ${season.reopens}.`
      : season.message;
  return (
    <aside className={`${styles.banner} on-dark`} aria-label="Season status">
      <div className={`wrap ${styles.inner}`}>
        <span className={styles.status} data-status={season.status}>
          <span className={styles.dot} aria-hidden="true" />
          {label[season.status]}
        </span>
        <p className={styles.message}>{message}</p>
        <p className={styles.verified}>
          Facts checked <time dateTime={facts.lastVerified}>{formatDate(facts.lastVerified)}</time>
        </p>
      </div>
    </aside>
  );
}
