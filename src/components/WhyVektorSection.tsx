import { Button } from "@/components/ui/Button/Button";
import { SectionHeading } from "@/components/ui/SectionHeading/SectionHeading";
import { CONTACT_INFO } from "@/data/footer";
import { CAL_MODAL_CONFIG } from "@/lib/cal";
import { cn } from "@/lib/utils";
import styles from "./WhyVektorSection.module.css";

interface WhyCard {
  id: string;
  title: string;
  detail: string;
  /** The tall 2-row anchor in the left column on tablet & desktop. */
  emphasis?: "feature";
}

export const WHY_CARDS: readonly WhyCard[] = [
  {
    id: "free-consultation",
    title: "Free Technical Consultation First",
    detail:
      "Every engagement starts with a free, no-pressure review of your current site or idea—mapping practical fixes before any money is discussed.",
    emphasis: "feature",
  },
  {
    id: "mobile-speed",
    title: "Sub-Second Mobile Speed",
    detail:
      "Engineered without bloated page builders or heavy scripts so mobile visitors stay, browse, and convert instead of bouncing.",
  },
  {
    id: "booking-checkout",
    title: "Bulletproof Booking & Checkout Flows",
    detail:
      "Payment gateways, reservation forms, and cart states tested end-to-end across real devices so revenue never stalls at the finish line.",
  },
  {
    id: "clear-scope",
    title: "Clear Scope, Zero Surprises",
    detail:
      "Plain-English deliverables, direct engineer communication, and transparent milestones upfront—never open-ended hourly billing.",
  },
  {
    id: "full-ownership",
    title: "100% Code & Asset Ownership",
    detail:
      "Full source repository, domain, and admin handover upon completion—clean, scalable architecture with zero lock-in.",
  },
];

const SECTION_HEADING = {
  text: "Why Vektor Labs",
  lines: ["Why", "Vektor Labs"],
} as const;

const CORNERS = ["tl", "tr", "bl", "br"] as const;

/**
 * Why Vektor Labs (Section 4). Compact five-card bento: one tall 2-row feature
 * on the left beside a 2x2 block on the right, resolving to a single column on
 * mobile. Every card is a `cursor-target` and carries the shared protruding "+"
 * corner registration marks.
 */
export function WhyVektorSection() {
  return (
    <section id="why-vektor" className={styles.section} aria-labelledby="why-vektor-title">
      <div className={`sectionwidth ${styles.inner}`}>
        <header className={styles.header}>
          <SectionHeading as="h2" id="why-vektor-title" heading={SECTION_HEADING} />
        </header>

        <ul className={styles.grid}>
          {WHY_CARDS.map((card, index) => (
            <li
              key={card.id}
              className={cn(styles.gridItem, card.emphasis === "feature" && styles.featureItem)}
            >
              <article
                className={cn(
                  styles.card,
                  card.emphasis === "feature" && styles.feature,
                  "cursor-target"
                )}
              >
                {CORNERS.map((corner) => (
                  <span
                    key={corner}
                    className={styles.crosshair}
                    data-corner={corner}
                    aria-hidden="true"
                  />
                ))}

                <span className={styles.index} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.detail}>{card.detail}</p>
                {card.emphasis === "feature" && (
                  <Button
                    href={CONTACT_INFO.bookingUrl}
                    variant="primary"
                    cursorLabel="Book a call"
                    data-cal-link={CONTACT_INFO.calLink}
                    data-cal-config={CAL_MODAL_CONFIG}
                    className={styles.featureCta}
                  >
                    Book a Free Call
                  </Button>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
