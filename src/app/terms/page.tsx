import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LegalDocument, type LegalSection } from "@/components/LegalDocument/LegalDocument";
import { CONTACT_INFO } from "@/data/footer";

export const metadata: Metadata = {
  title: "Terms of Work — Vektor Labs",
  description:
    "How Vektor Labs scopes, prices, delivers, and hands off web design and development projects.",
};

const SECTIONS: readonly LegalSection[] = [
  {
    heading: "What these terms cover",
    body: `These terms describe how ${CONTACT_INFO.brandName} works with clients on fixed-scope builds, sprint packages, and ongoing care plans. Every project also gets a written proposal or statement of work; if anything in that document conflicts with this page, the proposal controls for that project.`,
  },
  {
    heading: "Proposals, scope, and quotes",
    body: "Prices shown on this site are starting points, not final quotes. Once we understand your requirements after a free consultation, we confirm the deliverables, revision rounds, timeline, and price in writing. Work outside that agreed scope can be quoted separately before it begins.",
  },
  {
    heading: "Payments",
    body: "Most projects are split into a deposit to reserve your slot and the balance before launch. Care plans are billed monthly in advance. Deposits are non-refundable once work has started, because they reserve time set aside for your project.",
  },
  {
    heading: "Revisions and approvals",
    body: "Each package includes a set number of revision rounds, listed in your proposal. A revision round is one consolidated list of changes. We pause timelines when we are waiting on feedback or content from you, and the delivery estimate resumes once we receive it.",
  },
  {
    heading: "What we need from you",
    body: "To hit the agreed timeline, please provide brand assets, copy, access to your domain, hosting, or existing accounts, and a single point of contact who can review and approve work. You confirm that any content you supply is yours to use or properly licensed.",
  },
  {
    heading: "Third-party tools and services",
    body: "Projects often rely on third-party services such as hosting, domains, payment gateways, booking tools, email platforms, or plugins. Those services are governed by their own terms and pricing. We configure them carefully, but we are not responsible for outages, price changes, or policy decisions made by third parties.",
  },
  {
    heading: "Launch, handoff, and ownership",
    body: "Once final payment is received, you own the custom designs, code, and content created specifically for your project (excluding third-party frameworks, plugins, and licensed assets). Eligible custom builds include a full repository handoff. Unless a care plan is in place, support after launch is limited to fixing defects reported within 14 days of delivery.",
  },
  {
    heading: "Ongoing care plans",
    body: "Monthly care plans cover updates, backups, uptime monitoring, and small content changes as described in your plan. They renew monthly and can be cancelled before the next billing date. Work not covered by your plan is quoted separately.",
  },
  {
    heading: "Limitation of liability",
    body: "We aim to deliver every project on time and to a high standard, but our total liability for any claim is limited to the fees you paid for the project giving rise to the claim. We are not liable for indirect or consequential losses such as lost profits or lost business.",
  },
  {
    heading: "Questions",
    body: `If anything here is unclear or you would like to talk through how it applies to your project, email ${CONTACT_INFO.email} before you book.`,
  },
];

export default function TermsOfWorkPage() {
  return (
    <>
      <LegalDocument
        eyebrow="Legal"
        title="Terms of Work"
        updated="December 2026"
        intro="How Vektor Labs scopes projects, handles payments and revisions, and hands over the finished work — written without the fine-print fog."
        sections={SECTIONS}
      />
      <Footer />
    </>
  );
}
