import { Button } from "@/components/ui/Button/Button";
import { CONTACT_INFO } from "@/data/footer";
import { CAL_MODAL_CONFIG } from "@/lib/cal";
import { HeroHeadline } from "./HeroHeadline";
import styles from "./Hero.module.css";

interface HeroCta {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  cursorLabel: string;
  calLink?: string;
  calConfig?: string;
}

const HERO_CTAS: readonly HeroCta[] = [
  {
    label: "Book a Free 30-Min Audit",
    href: CONTACT_INFO.bookingUrl,
    variant: "primary",
    cursorLabel: "Book a call",
    calLink: CONTACT_INFO.calLink,
    calConfig: CAL_MODAL_CONFIG,
  },
  { label: "Explore Packages", href: "#packages", variant: "secondary", cursorLabel: "View packages" },
  { label: "See Our Work", href: "#work", variant: "secondary", cursorLabel: "View work" },
];

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.background} aria-hidden="true" />

      <div className={`sectionwidth ${styles.inner}`}>
        <HeroHeadline />

        <p className={`lead ${styles.subtext}`}>
          Fixed-price web builds, payment integrations, and speed rescues&mdash;shipped in
          days, not months.
        </p>

        {/* eslint-disable-next-line @next/next/no-img-element -- static SVG strip; next/image cannot optimize it */}
        <img
          src="/other/trust.svg"
          alt="Five-star reviews on Clutch, Trustpilot and Google"
          width={274}
          height={30}
          className={styles.trust}
          decoding="async"
        />

        <div className={styles.actions}>
          {HERO_CTAS.map((cta) => (
            <Button
              key={cta.href}
              href={cta.href}
              variant={cta.variant}
              size="lg"
              cursorLabel={cta.cursorLabel}
              {...(cta.calLink
                ? { "data-cal-link": cta.calLink, "data-cal-config": cta.calConfig }
                : {})}
            >
              {cta.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
