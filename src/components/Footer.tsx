import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import {
  CONTACT_INFO,
  FOOTER_COLUMNS,
  type FooterLink,
} from "@/data/footer";
import { CAL_MODAL_CONFIG } from "@/lib/cal";
import { cn } from "@/lib/utils";
import styles from "./Footer.module.css";

function ArrowUpRightIcon() {
  return (
    <svg
      className={styles.externalIcon}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className={styles.channelIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M5.2 2.5 6.7 5 5.5 6.3a8.7 8.7 0 0 0 4.2 4.2L11 9.3l2.5 1.5v2a.9.9 0 0 1-1 .9A10.9 10.9 0 0 1 2.3 3.5a.9.9 0 0 1 .9-.9h2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg className={styles.channelIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M13.5 7.5a5.5 5.5 0 0 1-8.05 4.88L2.5 13.5l1.12-2.95A5.5 5.5 0 1 1 13.5 7.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6.15 5.55c.3-.18.6-.08.75.2l.4.72c.12.22.08.48-.08.65l-.34.34c.32.62.82 1.12 1.44 1.44l.34-.34c.17-.16.43-.2.65-.08l.72.4c.28.15.38.45.2.75l-.18.3c-.3.5-.92.72-1.48.55a7.25 7.25 0 0 1-4.65-4.65c-.17-.56.05-1.18.55-1.48l.68-.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className={styles.channelIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <rect x="2" y="3.5" width="12" height="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="m2.75 4.25 5.25 4 5.25-4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className={styles.channelIcon} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M9.4 14V8.7h1.78l.27-2.07H9.4V5.31c0-.6.17-1.01 1.03-1.01h1.1V2.45c-.19-.03-.84-.08-1.6-.08-1.58 0-2.66.97-2.66 2.74v1.52H5.48V8.7h1.79V14h2.13Z" />
    </svg>
  );
}

const CHANNELS = [
  {
    key: "call",
    label: CONTACT_INFO.phoneDisplay,
    href: CONTACT_INFO.phoneHref,
    cursorLabel: "Call Vektor Labs",
    Icon: PhoneIcon,
    external: false,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    href: CONTACT_INFO.whatsappHref,
    cursorLabel: "Chat on WhatsApp",
    Icon: ChatIcon,
    external: true,
  },
  {
    key: "email",
    label: CONTACT_INFO.email,
    href: CONTACT_INFO.emailHref,
    cursorLabel: "Email Vektor Labs",
    Icon: MailIcon,
    external: false,
  },
  {
    key: "facebook",
    label: "Facebook",
    href: CONTACT_INFO.facebookUrl,
    cursorLabel: "Open Facebook",
    Icon: FacebookIcon,
    external: true,
  },
] as const;

function FooterAnchor({ link }: { link: FooterLink }) {
  const isRoute = link.href.startsWith("/");
  const isExternal = link.external ?? /^https?:\/\//.test(link.href);
  const cursorLabel = link.booking
    ? "Book a free call"
    : isExternal
      ? `Open ${link.label}`
      : link.href.includes("#")
        ? `Go to ${link.label}`
        : link.label;

  const content = (
    <>
      <span>{link.label}</span>
      {isExternal && <ArrowUpRightIcon />}
    </>
  );

  if (link.booking) {
    return (
      <a
        href={link.href}
        className={cn(styles.link, "cursor-target")}
        data-cursor-label={cursorLabel}
        data-cal-link={CONTACT_INFO.calLink}
        data-cal-config={CAL_MODAL_CONFIG}
      >
        {content}
      </a>
    );
  }

  if (isRoute) {
    return (
      <Link href={link.href} className={cn(styles.link, "cursor-target")} data-cursor-label={cursorLabel}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={link.href}
      className={cn(styles.link, "cursor-target")}
      data-cursor-label={cursorLabel}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}

/**
 * Copyright year read from the clock inside a long-lived cache scope.
 * Cache Components rejects `new Date()` during prerendering; `cacheLife("max")`
 * caches the year until the next build, which is all a copyright line needs.
 */
async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/**
 * Site footer (Section 7). Brand, tagline, contact channels and all link groups
 * come from `CONTACT_INFO` and `FOOTER_COLUMNS` so every detail is editable in
 * `src/data/footer.ts`.
 */
export async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className={styles.footer}>
      <div className={`sectionwidth ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link
              href="/"
              className={cn(styles.logo, "cursor-target")}
              aria-label={`${CONTACT_INFO.brandName} — home`}
              data-cursor-label="Back to top"
            >
              <Image
                src="/brand/vector-labs-dark.png"
                alt={CONTACT_INFO.brandName}
                width={1683}
                height={393}
                sizes="196px"
                className={styles.logoImage}
              />
            </Link>

            <p className={styles.tagline}>{CONTACT_INFO.tagline}</p>

            <p className={styles.location}>
              <span className={styles.locationDot} aria-hidden="true" />
              {CONTACT_INFO.locationNote}
            </p>

            <ul className={styles.channels} aria-label="Contact channels">
              {CHANNELS.map(({ key, label, href, cursorLabel, external, Icon }) => (
                <li key={key} className={styles.channelItem}>
                  <a
                    href={href}
                    className={cn(styles.channel, "cursor-target")}
                    data-cursor-label={cursorLabel}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon />
                    <span className={styles.channelLabel}>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className={styles.columns} aria-label="Footer">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className={styles.column}>
                <h3 className={styles.columnTitle}>{column.title}</h3>
                <ul className={styles.linkList}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterAnchor link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {year} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <p className={styles.attribution}>
            Designed &amp; engineered in-house by {CONTACT_INFO.brandName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
