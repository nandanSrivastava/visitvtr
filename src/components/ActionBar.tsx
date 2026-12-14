import { site } from "@/content/site";
import { helloMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./ActionBar.module.css";

/** Always-reachable contact (PRD W10): a bottom bar on phones, a floating button on desktop. */
export function ActionBar() {
  const wa = waLink(helloMessage);
  return (
    <>
      <div className={styles.bar}>
        <a className={`btn ${styles.primary}`} href={wa} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" />
          WhatsApp us
        </a>
        <a className={`btn btn--dark ${styles.secondary}`} href={`tel:${site.phoneDial}`}>
          <Icon name="phone" />
          Call
        </a>
      </div>
      <a className={styles.float} href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <Icon name="whatsapp" size={28} />
      </a>
    </>
  );
}
