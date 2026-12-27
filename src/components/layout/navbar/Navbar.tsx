import Image from "next/image";
import Link from "next/link";
import { StaggeredMenu } from "@/components/ui/StaggeredMenu/StaggeredMenu";
import { CONTACT_INFO } from "@/data/footer";
import { CAL_MODAL_CONFIG } from "@/lib/cal";
import styles from "./Navbar.module.css";

// Root-absolute anchors keep the navbar usable from sub-pages such as /privacy
// and /terms, while still scrolling in-page on the home route.
const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Packages", href: "/#packages" },
  { label: "Contact", href: "/#contact" },
] as const;

const MOBILE_MENU_ITEMS = [
  { label: "Work", ariaLabel: "Go to the Work section", link: "/#work" },
  { label: "Packages", ariaLabel: "Go to the Packages section", link: "/#packages" },
  { label: "Contact", ariaLabel: "Go to the contact section", link: "/#contact" },
  {
    label: "Book a Call",
    ariaLabel: "Book a free 30-minute call",
    link: CONTACT_INFO.bookingUrl,
    dataCalLink: CONTACT_INFO.calLink,
    dataCalConfig: CAL_MODAL_CONFIG,
  },
];

export function Navbar() {
  return (
    <>
      {/* Desktop navbar */}
      <header className={`hidden lg:block ${styles.header}`}>
        <div className={`sectionwidth ${styles.bar}`}>
          <Link href="/" className={`${styles.logo} cursor-target`} aria-label="Vektor Labs — home">
            <Image
              src="/brand/vector-labs-light.png"
              alt="Vektor Labs"
              width={1683}
              height={393}
              priority
              sizes="206px"
              className={styles.logoImage}
            />
          </Link>

          <nav aria-label="Primary" className={styles.desktopNav}>
            <ul className={styles.navGroup}>
              {NAV_LINKS.map((link) => (
                <li key={link.href} className={styles.navItem}>
                  <Link href={link.href} className={`${styles.navLink} cursor-target`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={CONTACT_INFO.bookingUrl}
              className={`btn ${styles.cta} cursor-target`}
              data-cursor-label="Book a call"
              data-cal-link={CONTACT_INFO.calLink}
              data-cal-config={CAL_MODAL_CONFIG}
            >
              Book 30-Min Call
            </a>
          </nav>
        </div>
      </header>

      {/* Mobile-only staggered menu (includes its own fixed header + toggle) */}
      <div className="lg:hidden">
        <StaggeredMenu
          position="right"
          isFixed
          items={MOBILE_MENU_ITEMS}
          displaySocials={false}
          displayItemNumbering
          colors={["var(--primary)", "var(--primary-tint)"]}
          accentColor="var(--primary)"
          logoUrl="/brand/vector-labs-light.png"
        />
      </div>
    </>
  );
}
