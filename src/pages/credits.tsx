import { LegalPage } from "@/components/LegalPage";
import { SitePhoto } from "@/components/SitePhoto";
import { photos } from "@/content/site";
import styles from "@/components/Credits.module.css";

export default function Credits() {
  return (
    <LegalPage
      title="Photo credits"
      description="Who took the photos on Visit VTR, and the licences they are shared under."
      path="/credits/"
      updated="14 Dec 2026"
    >
      <p>
        These photos were shared by their photographers on Wikimedia Commons under free licences. Thank you to each of
        them. We resized and compressed every photo for the web; any other change is noted below. Photos under a CC BY-SA
        licence are shared under the same licence here.
      </p>
      <ol role="list" className={styles.list}>
        {Object.values(photos).map((photo) => (
          <li key={photo.src} className={styles.item}>
            <SitePhoto photo={photo} sizes="160px" className={styles.thumb} />
            <div>
              <h2 className={styles.place}>{photo.place}</h2>
              <p>
                &ldquo;{photo.credit.title}&rdquo; by {photo.credit.author},{" "}
                <a href={photo.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">
                  {photo.credit.license}
                </a>
                . {photo.credit.changes}
              </p>
              <p>
                <a href={photo.credit.source} target="_blank" rel="noopener noreferrer">
                  Original on Wikimedia Commons
                </a>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </LegalPage>
  );
}
