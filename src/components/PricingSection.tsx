import { Button } from "@/components/ui/Button/Button";
import {
  SectionHeading,
  type SectionHeadingContent,
} from "@/components/ui/SectionHeading/SectionHeading";
import { CONTACT_INFO } from "@/data/footer";
import { PRICING_DATA, type PricingVariant } from "@/data/pricing";
import { buildCalConfig } from "@/lib/cal";
import { cn } from "@/lib/utils";
import styles from "./PricingSection.module.css";

const SECTION_HEADING: SectionHeadingContent = {
  text: PRICING_DATA.heading,
  lines: ["Transparent Starting Ranges", "After Your Free Call"],
  mobileLines: ["Transparent Starting", "Ranges After", "Your Free Call"],
};

const CORNERS = ["tl", "tr", "bl", "br"] as const;

const CURSOR_LABELS: Record<PricingVariant, string> = {
  fix: "Book a fix sprint",
  launchpad: "Start my launchpad",
  custom: "Scope your MVP",
  bespoke: "Contact us",
};

function ArrowRightIcon() {
  return (
    <svg className={styles.ctaIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.5 8h10M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg className={styles.ctaIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <rect x="2" y="3.5" width="12" height="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="m2.5 4.5 5.5 4.25L13.5 4.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m3 8.5 3.25 3.25L13 4.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className={styles.badgeIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m8 1.75 1.9 3.95 4.35.6-3.15 3.05.75 4.35L8 11.65 4.15 13.7l.75-4.35L1.75 6.3l4.35-.6L8 1.75Z" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * Pricing & Engagement Tracks (Section 5). Four-tier matrix with numbered
 * header strips, a single highlighted "Most Popular" tier (Startup WordPress
 * Launchpad), winter-sale pricing (20% off the first three tiers; Custom Plan
 * stays tailored and undiscounted), full-width CTAs and checklist deliverables.
 * Every card and action opts into TargetCursor.
 */
export function PricingSection() {
  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      {/* Existing navigation and hero links point at #packages; keep it as an alias. */}
      <span id="packages" className={styles.anchorAlias} aria-hidden="true" />

      <div className={`sectionwidth ${styles.inner}`}>
        <header className={styles.header}>
          <SectionHeading as="h2" id="pricing-title" heading={SECTION_HEADING} />
          <p className={`lead ${styles.subheading}`}>{PRICING_DATA.subheading}</p>
        </header>

        <ul className={styles.matrix}>
          {PRICING_DATA.tiers.map((tier) => (
            <li key={tier.id} className={styles.matrixItem}>
              <article
                className={cn(styles.card, tier.featured && styles.cardFeatured, "cursor-target")}
                data-tier={tier.variant}
              >
                {CORNERS.map((corner) => (
                  <span
                    key={corner}
                    className={styles.crosshair}
                    data-corner={corner}
                    aria-hidden="true"
                  />
                ))}

                <header className={styles.strip}>
                  <span className={styles.badge}>
                    {tier.featured && <StarIcon />}
                    {tier.badge}
                  </span>
                  <span className={styles.index} aria-hidden="true">
                    {tier.index}
                  </span>
                </header>

                <div className={styles.body}>
                  <h3 className={styles.title}>{tier.title}</h3>

                  <p className={styles.price}>
                    <span className={styles.priceMeta}>
                      <span className={styles.pricePrefix}>{tier.pricePrefix}</span>
                      {tier.regularPrice && (
                        <span className={styles.saleTag}>{PRICING_DATA.saleLabel}</span>
                      )}
                    </span>
                    <span className={styles.priceRow}>
                      <span className={styles.priceValue}>{tier.priceDisplay}</span>
                      {tier.regularPrice && (
                        <s className={styles.priceOriginal}>
                          <span className="sr-only">Regular price </span>
                          {tier.regularPrice}
                        </s>
                      )}
                    </span>
                  </p>
                  <p className={styles.priceNote}>{tier.priceNote}</p>

                  <div className={styles.ctaRow}>
                    <Button
                      href={tier.ctaHref}
                      variant={tier.featured ? "primary" : "secondary"}
                      cursorLabel={CURSOR_LABELS[tier.variant]}
                      data-cal-link={CONTACT_INFO.calLink}
                      data-cal-config={buildCalConfig({
                        notes: `Interested in: ${tier.title}`,
                      })}
                      className={styles.ctaButton}
                    >
                      {tier.ctaIcon === "envelope" ? (
                        <>
                          <EnvelopeIcon />
                          {tier.ctaLabel}
                        </>
                      ) : (
                        <>
                          {tier.ctaLabel}
                          <ArrowRightIcon />
                        </>
                      )}
                    </Button>
                  </div>

                  <p className={styles.featuresLabel}>{tier.featuresLabel}</p>
                  <ul className={styles.features}>
                    {tier.features.map((feature) => (
                      <li key={feature} className={styles.feature}>
                        <span className={styles.check} aria-hidden="true">
                          <CheckIcon className={styles.checkIcon} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <p className={styles.addOn}>{PRICING_DATA.addOn}</p>
      </div>
    </section>
  );
}
