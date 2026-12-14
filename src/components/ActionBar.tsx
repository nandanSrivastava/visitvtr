import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { helloMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./ActionBar.module.css";

/**
 * Always-reachable contact (PRD W10): a floating glass dock on phones, a round button on desktop.
 * The dock slides up once the hero (which has its own WhatsApp button) is scrolled past, and
 * slides away over the footer, which has every contact button.
 */
export function ActionBar() {
  const wa = waLink(helloMessage);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-sentinel");
    const footer = document.querySelector("footer");
    let pastHero = !hero; // pages without a hero show the dock straight away
    let atFooter = false;
    const update = () => setShow(pastHero && !atFooter);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting;
        if (e.target === footer) atFooter = e.isIntersecting;
      }
      update();
    });
    if (hero) io.observe(hero);
    if (footer) io.observe(footer);
    update();
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* inert while tucked away, so keyboard users don't tab into a hidden bar */}
      <div className={styles.dock} data-show={show || undefined} inert={!show}>
        <a className={styles.wa} href={wa} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={20} />
          WhatsApp us
        </a>
        <a className={styles.call} href={`tel:${site.phoneDial}`}>
          <Icon name="phone" size={18} />
          Call
        </a>
      </div>
      <a className={styles.float} href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <Icon name="whatsapp" size={28} />
      </a>
    </>
  );
}
