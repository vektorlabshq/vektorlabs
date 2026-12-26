export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
  /** Opens the Cal.com booking modal on desktop (href is the direct link everywhere else). */
  booking?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface ContactInfo {
  brandName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  facebookUrl: string;
  locationNote: string;
  /** Live Cal.com booking page — the href fallback for every booking button. */
  bookingUrl: string;
  /** Cal.com event slug used by the embed modal (`data-cal-link`). */
  calLink: string;
}

/**
 * Cal.com booking link. Set `NEXT_PUBLIC_CAL_BOOKING_URL` in `.env.local`
 * (see `.env.example`) to change where every booking button points without
 * touching code. Falls back to the live page if the variable is missing.
 */
const DEFAULT_CAL_BOOKING_URL = "https://cal.com/vektorlabs/15-min-meet";

function resolveBookingUrl(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return DEFAULT_CAL_BOOKING_URL;
  // Tolerate a pasted "cal.com/…" without the protocol.
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

/** Event slug for the embed modal (`data-cal-link`), e.g. "vektorlabs/15-min-meet". */
function calLinkFromBookingUrl(bookingUrl: string): string {
  try {
    return new URL(bookingUrl).pathname.replace(/^\/+|\/+$/g, "");
  } catch {
    return "";
  }
}

const CAL_BOOKING_URL = resolveBookingUrl(process.env.NEXT_PUBLIC_CAL_BOOKING_URL);
const CAL_LINK = calLinkFromBookingUrl(CAL_BOOKING_URL) || "vektorlabs/15-min-meet";

export const CONTACT_INFO: ContactInfo = {
  brandName: "Vektor Labs",
  tagline: "Thoughtful web engineering, honest diagnostics, and free consultations.",
  phoneDisplay: "01727569727",
  phoneHref: "tel:+8801727569727",
  whatsappHref: "https://wa.me/8801727569727",
  email: "vektorlabs.hq@gmail.com",
  emailHref: "mailto:vektorlabs.hq@gmail.com?subject=Free%20Consultation%20%E2%80%94%20Vektor%20Labs",
  facebookUrl: "https://www.facebook.com/vektorlabs.hq/",
  locationNote: "Remote & local consultations",
  bookingUrl: CAL_BOOKING_URL,
  calLink: CAL_LINK,
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Sections",
    links: [
      { label: "What We Build", href: "/#what-we-build" },
      { label: "Featured Work", href: "/#work" },
      { label: "Why Vektor Labs", href: "/#why-vektor" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Consultations",
    links: [
      {
        label: "Book a Free Call",
        href: CONTACT_INFO.bookingUrl,
        external: false,
        booking: true,
      },
      { label: "WhatsApp Direct", href: CONTACT_INFO.whatsappHref, external: true },
      { label: "Facebook Page", href: CONTACT_INFO.facebookUrl, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Work", href: "/terms" },
    ],
  },
];
