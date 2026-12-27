import { CONTACT_INFO } from "./footer";

export type PricingVariant = "fix" | "launchpad" | "custom" | "bespoke";

export interface PricingTier {
  id: string;
  index: string;
  badge: string;
  title: string;
  pricePrefix: string;
  /** Winter-sale price shown large (or the tailored "Custom" label). */
  priceDisplay: string;
  /** Pre-sale price shown struck through beside the sale price; omitted when the tier isn't discounted. */
  regularPrice?: string;
  priceNote: string;
  ctaLabel: string;
  ctaHref: string;
  /** Which icon leads/trails the CTA label (arrow by default). */
  ctaIcon?: "arrow" | "envelope";
  variant: PricingVariant;
  featured?: boolean;
  featuresLabel: string;
  features: string[];
}

export const PRICING_DATA: {
  heading: string;
  subheading: string;
  saleLabel: string;
  addOn: string;
  tiers: PricingTier[];
} = {
  heading: "Transparent starting ranges after your free call",
  subheading:
    "Every project starts with a free diagnostic session. Winter sale: 20% off the first three tiers — Custom Plans stay tailored to your scope, integrations, and timeline.",
  saleLabel: "20% OFF",
  addOn:
    "Need ongoing updates, backups & uptime monitoring? Monthly Care Plans start at $49/mo.",
  tiers: [
    {
      id: "bug-speed-fix-sprint",
      index: "01",
      badge: "QUICK FIX",
      title: "Bug & Speed Fix Sprint",
      pricePrefix: "Starting at",
      priceDisplay: "$31.60",
      regularPrice: "$39.50",
      priceNote: "FIXED-SCOPE SPRINT · 48-HOUR TURNAROUND",
      ctaLabel: "Book a Fix Sprint",
      ctaHref: CONTACT_INFO.bookingUrl,
      variant: "fix",
      featuresLabel: "WHAT YOU GET",
      features: [
        "Fix 1–2 specific bugs (mobile layout, broken forms, checkout/payment flow)",
        "Core Web Vitals speed pass",
        "48-hour turnaround",
        "1 revision round",
      ],
    },
    {
      id: "startup-wordpress-launchpad",
      index: "02",
      badge: "MOST POPULAR",
      title: "Startup WordPress Launchpad",
      pricePrefix: "Starting at",
      priceDisplay: "$79.60",
      regularPrice: "$99.50",
      priceNote: "5–7 DAY DELIVERY · 2 REVISION ROUNDS",
      ctaLabel: "Start My Launchpad",
      ctaHref: CONTACT_INFO.bookingUrl,
      variant: "launchpad",
      featured: true,
      featuresLabel: "WHAT YOU GET",
      features: [
        "Up to 4 responsive pages",
        "Clean, conversion-focused setup",
        "Mobile optimization",
        "Contact/booking integration",
        "Basic SEO setup",
        "5–7 day delivery",
        "2 revision rounds",
      ],
    },
    {
      id: "custom-coded-web-app-mvp",
      index: "03",
      badge: "CUSTOM BUILD",
      title: "Custom Coded Web App / MVP",
      pricePrefix: "Starting at",
      priceDisplay: "$319.60+",
      regularPrice: "$399.50+",
      priceNote: "MILESTONE-BASED · SCOPED ON CALL",
      ctaLabel: "Scope Your MVP",
      ctaHref: CONTACT_INFO.bookingUrl,
      variant: "custom",
      featuresLabel: "WHAT YOU GET",
      features: [
        "Custom Next.js + Tailwind architecture",
        "API/database/payment integration",
        "Scalable component system",
        "Staging deployment",
        "Full GitHub repo handoff",
      ],
    },
    {
      id: "custom-plan",
      index: "04",
      badge: "BESPOKE WEB",
      title: "Custom Plan",
      pricePrefix: "Tailored quote",
      priceDisplay: "Custom",
      priceNote: "TAILORED SCOPE & TERMS",
      ctaLabel: "Contact Us",
      ctaHref: CONTACT_INFO.bookingUrl,
      ctaIcon: "envelope",
      variant: "bespoke",
      featuresLabel: "EVERYTHING IN CUSTOM, PLUS",
      features: [
        "Multi-vendor, booking or internal ops portals",
        "Legacy CMS & database migrations",
        "Custom AI integrations & automation pipelines",
        "Dedicated rollout & priority SLA options",
      ],
    },
  ],
};
