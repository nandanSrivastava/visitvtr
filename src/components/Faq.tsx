import { faqs } from "@/content/site";
import { helloMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section id="faq" className={`section ${styles.section}`} aria-labelledby="faq-title">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <h2 id="faq-title" className="section-title">
            Before you travel
          </h2>
          <p className="section-lede">The questions families and first-time visitors ask us most.</p>
          <a className="btn btn--ghost" href={waLink(helloMessage)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Ask us something else
          </a>
        </div>
        <div className={styles.list}>
          {faqs.map((f) => (
            <details key={f.q} className={styles.item}>
              <summary className={styles.q}>
                <span>{f.q}</span>
                <span className={styles.toggle} aria-hidden="true">
                  <Icon name="plus" size={20} />
                </span>
              </summary>
              <div className={styles.a}>
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
