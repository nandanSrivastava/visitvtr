import { useEffect, useRef, useState, type MouseEvent } from "react";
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

  const sheetRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const openMenu = () => {
    const menu = menuRef.current;
    if (!menu || menu.open) return;
    menu.showModal();
    setMenuOpen(true);
    // Focus the panel itself, not the close button, so no focus ring flashes on a tap.
    // Tab still reaches the close button first.
    sheetRef.current?.focus({ preventScroll: true });
  };

  /** Fades the menu out, then closes it and runs `after` (e.g. scrolling to a section). */
  const closeMenu = (after?: () => void) => {
    const menu = menuRef.current;
    if (!menu?.open || closing) return;
    const finish = () => {
      menu.close();
      setClosing(false);
      setMenuOpen(false);
      after?.();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    setClosing(true);
    window.setTimeout(finish, 240);
  };

  /** Menu links on the home page close the menu first, then glide to the section. */
  const goTo = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (prefix) return; // other pages: a normal link to the home page
    e.preventDefault();
    closeMenu(() => {
      if (window.location.hash === hash) document.querySelector(hash)?.scrollIntoView();
      else window.location.hash = hash;
    });
  };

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
          <button
            type="button"
            className={styles.menuButton}
            onClick={openMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        className={styles.sheet}
        aria-label="Menu"
        data-closing={closing || undefined}
        onCancel={(e) => {
          // Esc: fade out like the close button instead of vanishing.
          e.preventDefault();
          closeMenu();
        }}
      >
        <div ref={sheetRef} className={styles.sheetInner} tabIndex={-1}>
          <div className={styles.sheetTop}>
            <span className={styles.brand} translate="no">
              <BrandMark />
              <span>{site.name}</span>
            </span>
            <button type="button" className={styles.menuButton} onClick={() => closeMenu()} aria-label="Close menu">
              <Icon name="close" />
            </button>
          </div>

          <nav aria-label="Menu">
            <ul role="list" className={styles.sheetList}>
              {navItems.map((item, i) => (
                <li key={item.href}>
                  <a href={`${prefix}${item.href}`} onClick={(e) => goTo(e, item.href)}>
                    <span className={styles.sheetNo} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.sheetLabel}>{item.label}</span>
                    <Icon name="arrow" size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.sheetFoot}>
            <a className={`btn ${styles.sheetCta}`} href={`${prefix}#plan`} onClick={(e) => goTo(e, "#plan")}>
              <Icon name="whatsapp" />
              Plan my trip on WhatsApp
            </a>
            <div className={styles.callCard}>
              <p className={styles.callTitle}>
                Call us <span>{site.supportHours}</span>
              </p>
              <ul role="list" className={styles.callList}>
                {site.phones.map((p) => (
                  <li key={p.dial}>
                    <a href={`tel:${p.dial}`}>
                      <span className={styles.callIcon} aria-hidden="true">
                        <Icon name="phone" size={16} />
                      </span>
                      <span className={styles.callNumber}>{p.display}</span>
                      <span className={styles.callAction} aria-hidden="true">
                        Call
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}

/** Wordmark glyph: the sun rising over the river, matching the hero. */
/**
 * Small mark from the Visit VTR logo: its dome, sun rising over the forest, and the Gandak.
 * The full illustrated badge (public/brand/badge-*.webp) is too detailed below about 120px,
 * so this flat version is used in the header, the menu and the browser tab.
 */
export function BrandMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 40 32" width="50" height="40" aria-hidden="true" focusable="false">
      <path className={styles.markEdge} d="M4.06 31.2A19.2 19.2 0 1 1 35.94 31.2Z" />
      <path className={styles.markForest} d="M4.84 30.2A18 18 0 1 1 35.16 30.2Z" />
      <path className={styles.markSky} d="M6.27 27.7A15.5 15.5 0 1 1 33.73 27.7Z" />
      <circle className={styles.markSun} cx="20" cy="20" r="6.5" />
      <path className={styles.markForest} d="M4.63 22.5C12 19 16 23.5 22 21.3C27 19.5 31 20.5 35.37 22.5L34 28.6H6Z" />
      <path className={styles.markRiver} d="M11 24.6H29M14.5 26.4H25.5" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
