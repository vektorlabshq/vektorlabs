import Image from "next/image";
import { Button } from "@/components/ui/Button/Button";
import ScrollStack, { ScrollStackItem } from "@/components/ui/ScrollStack/ScrollStack";
import { SectionHeading } from "@/components/ui/SectionHeading/SectionHeading";
import { CONTACT_INFO } from "@/data/footer";
import { CAL_MODAL_CONFIG } from "@/lib/cal";
import { cn } from "@/lib/utils";
import styles from "./WhatWeBuildSection.module.css";

interface BuildIllustration {
  src: string;
  /** Intrinsic dimensions keep the card height stable before the image loads. */
  width: number;
  height: number;
  alt: string;
}

interface BuildType {
  heading: string;
  description: string;
  cta: string;
  /** Short TargetCursor caption shown above the button while the reticle is locked. */
  cursorLabel: string;
  href: string;
  illustration: BuildIllustration;
  /** The custom fallback card gets the Ice Cobalt tint and solid button. */
  featured?: boolean;
}

/**
 * Core service categories (most-built first), ending with the custom fallback card.
 * Descriptions stay customer-value focused: who needs the build, why they need it,
 * and what changes for them once it is live.
 */
export const BUILD_TYPES: readonly BuildType[] = [
  {
    heading: "Booking & Reservation Sites",
    description:
      "For hospitality, clinics, studios, and local service businesses that lose bookings to phone tag, no-shows, or clunky forms. Give customers a fast, confident way to reserve and confirm from any device—and spend less time chasing schedules.",
    cta: "Discuss a Booking Flow",
    cursorLabel: "Discuss booking",
    href: CONTACT_INFO.bookingUrl,
    illustration: {
      src: "/whatWeBuild/booking_illustration.png",
      width: 2048,
      height: 1536,
      alt: "Airline booking homepage mockup with flight search fields and booking tabs",
    },
  },
  {
    heading: "Conversion Storefronts & Checkouts",
    description:
      "For shop owners and makers who work hard to earn every visit and still watch shoppers abandon at checkout. Fast product pages and a checkout customers trust mean fewer drop-offs, fewer support headaches, and more complete orders.",
    cta: "Review Your Checkout",
    cursorLabel: "Review checkout",
    href: CONTACT_INFO.bookingUrl,
    illustration: {
      src: "/whatWeBuild/ecommerce_illustration.png",
      width: 844,
      height: 688,
      alt: "Furniture storefront homepage mockup with product collections, ratings, and service highlights",
    },
  },
  {
    heading: "Full-Stack Web Platforms & Portals",
    description:
      "For teams running operations on spreadsheets, email threads, and disconnected tools that slow every decision. Custom dashboards, logins, and workflows fit how your team actually works—so information stays in one reliable place and you can grow without extra admin.",
    cta: "Plan a Custom Build",
    cursorLabel: "Plan custom build",
    href: CONTACT_INFO.bookingUrl,
    illustration: {
      src: "/whatWeBuild/fullstack_illustration.png",
      width: 6400,
      height: 4800,
      alt: "Web platform mockup showing real-time meeting analysis with a call transcript and AI notes",
    },
  },
  {
    heading: "High-Speed Marketing & Launch Sites",
    description:
      "For new launches and growing companies whose first impression has to earn trust in seconds. Clear positioning, fast loading, and search-ready structure turn more visitors into enquiries you can act on—instead of a brochure that quietly sits unread.",
    cta: "Book a Free Review",
    cursorLabel: "Book a review",
    href: CONTACT_INFO.bookingUrl,
    illustration: {
      src: "/whatWeBuild/marketing_illustration.png",
      width: 1024,
      height: 768,
      alt: "Marketing agency landing page mockup with a bold headline, service stats, and call-to-action",
    },
  },
  {
    heading: "Nothing matching? Let's make another type for you!",
    description:
      "For businesses whose needs don't fit a standard package—internal tools, niche marketplaces, hybrid CMS setups, or one-of-a-kind workflows. Bring the problem to a free call and we'll map out a reliable solution built around how you actually work, not a template that forces compromises.",
    cta: "Start a Custom Consultation",
    cursorLabel: "Start a consultation",
    href: CONTACT_INFO.bookingUrl,
    illustration: {
      src: "/whatWeBuild/custom_illustration.png",
      width: 829,
      height: 528,
      alt: "Custom web application wireframe with a sidebar, content cards, and detail panel",
    },
    featured: true,
  },
];

/** Section heading — animated by the shared SectionHeading (TechText metrics effect on scroll). */
const SECTION_HEADING = {
  text: "Let's find what you need, not just templates for All.",
  lines: ["Let's find what you need,", "Not just templates for All"],
  mobileLines: ["Let's find what you need,", "Not just templates for All"],
} as const;

const CORNERS = ["tl", "tr", "bl", "br"] as const;

export function WhatWeBuildSection() {
  return (
    <section id="what-we-build" className={styles.section} aria-labelledby="what-we-build-title">
      <div className={`sectionwidth ${styles.inner}`}>
        <header className={styles.header}>
          <SectionHeading as="h2" id="what-we-build-title" heading={SECTION_HEADING} />

          <p className={`lead ${styles.subtitle}`}>
            Every build starts with a free consultation&mdash;shaped around how your business
            actually works.
          </p>
        </header>

        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          className={styles.stack}
          stackPosition="16%"
          itemDistance={100}
          itemStackDistance={24}
          itemScale={0.05}
          baseScale={0.9}
          dimAmount={0.3}
          holdDistance={300}
        >
          {BUILD_TYPES.map((item) => (
            <ScrollStackItem key={item.heading}>
              <article className={cn(styles.card, item.featured && styles.cardFeatured, "cursor-target")}>
                {CORNERS.map((corner) => (
                  <span
                    key={corner}
                    className={styles.crosshair}
                    data-corner={corner}
                    aria-hidden="true"
                  />
                ))}

                <div className={styles.visual}>
                  <Image
                    src={item.illustration.src}
                    alt={item.illustration.alt}
                    width={item.illustration.width}
                    height={item.illustration.height}
                    sizes="(min-width: 820px) 420px, 90vw"
                    className={styles.illustration}
                  />
                </div>

                <div className={styles.content}>
                  <h3 className={styles.cardTitle}>{item.heading}</h3>
                  <p className={styles.description}>{item.description}</p>
                  <div className={styles.action}>
                    <Button
                      href={item.href}
                      variant={item.featured ? "primary" : "secondary"}
                      cursorLabel={item.cursorLabel}
                      data-cal-link={CONTACT_INFO.calLink}
                      data-cal-config={CAL_MODAL_CONFIG}
                    >
                      {item.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
