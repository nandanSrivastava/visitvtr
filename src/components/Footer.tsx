import Link from "next/link";
import { site } from "@/content/site";
import { helloMessage, waLink } from "@/lib/whatsapp";
import { BrandMark } from "./Header";
import { Icon } from "./Icon";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`${styles.footer} on-dark`}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <p className={styles.brand} translate="no">
              <BrandMark />
              {site.name}
            </p>
            <p className={styles.tag}>A local travel desk for Valmiki Nagar and the Valmiki Tiger Reserve.</p>
            <div className={styles.contact}>
              <a className="btn" href={waLink(helloMessage)} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />
                Chat on WhatsApp
              </a>
              {site.phones.map((p) => (
                <a key={p.dial} className="btn btn--ghost" href={`tel:${p.dial}`}>
                  <Icon name="phone" />
                  {p.display}
                </a>
              ))}
            </div>
            <p className={styles.hours}>Support {site.supportHours}.</p>
          </div>

          <div className={styles.cols}>
            <div>
              <h2 className={styles.colTitle}>Grievance officer</h2>
              <p>{site.grievance.name}</p>
              {site.grievance.phones.map((p) => (
                <p key={p.dial}>
                  <a className="link" href={`tel:${p.dial}`}>
                    {p.display}
                  </a>
                </p>
              ))}
              <p>
                <a className="link" href={`mailto:${site.grievance.email}`}>
                  {site.grievance.email}
                </a>
              </p>
              <p className={styles.small}>We acknowledge every complaint within 48 hours.</p>
            </div>
            <div>
              <h2 className={styles.colTitle}>Policies</h2>
              <ul role="list" className={styles.links}>
                <li>
                  <Link href="/cancellation/">Cancellation and refunds</Link>
                </li>
                <li>
                  <Link href="/terms/">Terms</Link>
                </li>
                <li>
                  <Link href="/privacy/">Privacy</Link>
                </li>
                <li>
                  <Link href="/credits/">Photo credits</Link>
                </li>
                {site.instagram ? (
                  <li>
                    <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <p className={styles.disclaimer}>{site.disclaimer}</p>
        <p className={styles.copy} suppressHydrationWarning>
          © {new Date().getFullYear()} {site.name}. No alcohol: Bihar is a dry state.
        </p>
      </div>
    </footer>
  );
}
