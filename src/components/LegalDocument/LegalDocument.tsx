import Link from "next/link";
import { CONTACT_INFO } from "@/data/footer";
import styles from "./LegalDocument.module.css";

export interface LegalSection {
  heading: string;
  body: string;
  bullets?: readonly string[];
}

interface LegalDocumentProps {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: readonly LegalSection[];
}

/**
 * Shared shell for short policy pages linked from the footer. Keeps legal
 * copy readable, on-brand and confined to the same blueprint/token system.
 */
export function LegalDocument({ eyebrow, title, updated, intro, sections }: LegalDocumentProps) {
  return (
    <main className={styles.page}>
      <article className={`sectionwidth ${styles.article}`}>
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link href="/" className="cursor-target" data-cursor-label="Back to home">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>

        <header className={styles.header}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.intro}>{intro}</p>
          <p className={styles.updated}>Last updated: {updated}</p>
        </header>

        <div className={styles.sections}>
          {sections.map((section, index) => (
            <section key={section.heading} className={styles.section}>
              <span className={styles.index} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className={styles.sectionBody}>
                <h2 className={styles.heading}>{section.heading}</h2>
                <p className={styles.body}>{section.body}</p>
                {section.bullets && (
                  <ul className={styles.bullets}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <aside className={styles.contact}>
          <h2 className={styles.contactTitle}>Questions about this page?</h2>
          <p className={styles.contactText}>
            Email{" "}
            <a href={CONTACT_INFO.emailHref} className={`${styles.link} cursor-target`} data-cursor-label="Email Vektor Labs">
              {CONTACT_INFO.email}
            </a>{" "}
            or call{" "}
            <a href={CONTACT_INFO.phoneHref} className={`${styles.link} cursor-target`} data-cursor-label="Call Vektor Labs">
              {CONTACT_INFO.phoneDisplay}
            </a>
            .
          </p>
          <Link href="/" className={`${styles.back} cursor-target`} data-cursor-label="Back to home">
            Back to Vektor Labs
          </Link>
        </aside>
      </article>
    </main>
  );
}
