import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { helloMessage, waLink } from "@/lib/whatsapp";
import { Icon } from "./Icon";
import styles from "./Header.module.css";

export const navItems = [
  { href: "#experiences", label: "Experiences" },
  { href: "#trips", label: "Trips" },
  { href: "#stays", label: "Stays" },
  { href: "#safari", label: "Safari" },
  { href: "#reach", label: "Getting here" },
  { href: "#faq", label: "FAQ" },
];

type Props = { /** Pages without a hero start with the solid header. */ solid?: boolean; homeHref?: string };

export function Header({ solid = false, homeHref = "#top" }: Props) {
  const [overHero, setOverHero] = useState(!solid);
  const menuRef = useRef<HTMLDialogElement>(null);
  const prefix = homeHref === "#top" ? "" : "/";

  useEffect(() => {
    if (solid) return;
    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setOverHero(Boolean(entry?.isIntersecting)), {
      rootMargin: "-68px 0px 0px 0px",
    });
    io.observe(sentinel);
    return () => io.disconnect();
  }, [solid]);

  const openMenu = () => menuRef.current?.showModal();
  const closeMenu = () => menuRef.current?.close();

  return (
    <header className={`${styles.header} ${overHero ? `${styles.clear} on-dark` : styles.solid}`}>
      <div className={`wrap ${styles.bar}`}>
        <a className={styles.brand} href={homeHref} translate="no">
          <BrandMark />
          <span>{site.name}</span>
        </a>

        <nav className={styles.nav} aria-label="Main">
          <ul role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={`${prefix}${item.href}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.end}>
          <a className={styles.call} href={`tel:${site.phoneDial}`}>
            <Icon name="phone" size={18} />
            <span>{site.phoneDisplay}</span>
          </a>
          <a className="btn btn--small" href={waLink(helloMessage)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Chat on WhatsApp
          </a>
          <button type="button" className={styles.menuButton} onClick={openMenu} aria-label="Open menu" aria-haspopup="dialog">
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <dialog ref={menuRef} className={styles.sheet} aria-label="Menu">
        <div className={styles.sheetTop}>
          <span className={styles.brand} translate="no">
            <BrandMark />
            <span>{site.name}</span>
          </span>
          <button type="button" className={styles.menuButton} onClick={closeMenu} aria-label="Close menu">
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Menu">
          <ul role="list" className={styles.sheetList}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={`${prefix}${item.href}`} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sheetActions}>
          <a className="btn" href={`${prefix}#plan`} onClick={closeMenu}>
            <Icon name="whatsapp" />
            Plan my trip on WhatsApp
          </a>
          {site.phones.map((p) => (
            <a key={p.dial} className="btn btn--ghost" href={`tel:${p.dial}`}>
              <Icon name="phone" />
              Call {p.display}
            </a>
          ))}
        </div>
      </dialog>
    </header>
  );
}

/** Wordmark glyph: the sun rising over the river, matching the hero. */
export function BrandMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
      <circle className={styles.markGround} cx="16" cy="16" r="15" />
      <circle className={styles.markSun} cx="16" cy="17" r="6.5" />
      <path className={styles.markGround} d="M3 18.5h26v1.8H3z" />
      <path className={styles.markRiver} d="M5 22h22M8 25.5h16" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
