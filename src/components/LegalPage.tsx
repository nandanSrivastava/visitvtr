import Link from "next/link";
import type { ReactNode } from "react";
import { ActionBar } from "./ActionBar";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Seo } from "./Seo";
import styles from "./LegalPage.module.css";

type Props = { title: string; description: string; path: string; updated?: string; children: ReactNode };

export function LegalPage({ title, description, path, updated, children }: Props) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header solid homeHref="/" />
      <main id="main" tabIndex={-1} className={styles.main}>
        <article className={`wrap ${styles.article}`}>
          <Link className={styles.back} href="/">
            Back to Visit VTR
          </Link>
          <h1 className={styles.title}>{title}</h1>
          {updated ? <p className={styles.updated}>Last updated {updated}</p> : null}
          <div className={styles.body}>{children}</div>
        </article>
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
