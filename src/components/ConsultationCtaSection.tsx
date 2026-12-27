"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button/Button";
import { CONTACT_INFO } from "@/data/footer";
import { CAL_MODAL_CONFIG } from "@/lib/cal";
import { cn } from "@/lib/utils";
import styles from "./ConsultationCtaSection.module.css";

/**
 * Optional POST target for consultation notes — point this at a Formspree form
 * or an internal API route (e.g. /api/consultation). When it is unset, or the
 * request fails, the form falls back to opening a prefilled email draft.
 */
const CONSULTATION_ENDPOINT = process.env.NEXT_PUBLIC_CONSULTATION_FORM_ENDPOINT;

const CORNERS = ["tl", "tr", "bl", "br"] as const;

const FIELD_ORDER = ["fullName", "company", "discussion", "contact"] as const;

type FieldName = (typeof FIELD_ORDER)[number];

interface FormValues {
  fullName: string;
  company: string;
  discussion: string;
  contact: string;
}

type FieldErrors = Partial<Record<FieldName, boolean>>;
type DeliveryMode = "endpoint" | "mailto";

interface SubmissionResult {
  firstName: string;
  contact: string;
  mode: DeliveryMode;
}

const EMPTY_FORM: FormValues = {
  fullName: "",
  company: "",
  discussion: "",
  contact: "",
};

const FIELD_ERROR_LABELS: Record<FieldName, string> = {
  fullName: "your full name",
  company: "your company name",
  discussion: "a short note on what you'd like to discuss",
  contact: "a valid email or phone number",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s().-]{5,}$/;

function isValidContact(value: string) {
  return EMAIL_PATTERN.test(value) || PHONE_PATTERN.test(value);
}

function validateForm(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.fullName.trim()) errors.fullName = true;
  if (!values.company.trim()) errors.company = true;
  if (!values.discussion.trim()) errors.discussion = true;
  if (!isValidContact(values.contact.trim())) errors.contact = true;

  return errors;
}

function buildErrorSummary(errors: FieldErrors) {
  const fields = FIELD_ORDER.filter((field) => errors[field]).map(
    (field) => FIELD_ERROR_LABELS[field],
  );

  if (fields.length === 0) return "";
  if (fields.length === 1) return `Please add ${fields[0]}.`;

  return `Please add ${fields.slice(0, -1).join(", ")} and ${fields[fields.length - 1]}.`;
}

function buildMailtoUrl(values: FormValues) {
  const fullName = values.fullName.trim();
  const company = values.company.trim();
  const discussion = values.discussion.trim();
  const contact = values.contact.trim();

  const subject = `Free consultation request — ${fullName}`;
  const body = [
    "Hi Vektor Labs,",
    "",
    `I am ${fullName}, and I am from ${company}. I had some concerns and would like to meet you for:`,
    "",
    discussion,
    "",
    `You can reach me at ${contact}.`,
  ].join("\n");

  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Grows an inline blank with its value so typed answers stay readable. */
function getInputWidth(value: string, placeholder: string, minCh: number) {
  return `${Math.max(minCh, value.length + 2, placeholder.length + 2)}ch`;
}

function PhoneIcon() {
  return (
    <svg className={styles.quickIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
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
    <svg className={styles.quickIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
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
    <svg className={styles.quickIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <rect x="2" y="3.5" width="12" height="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="m2.75 4.25 5.25 4 5.25-4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className={styles.quickIcon} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M9.4 14V8.7h1.78l.27-2.07H9.4V5.31c0-.6.17-1.01 1.03-1.01h1.1V2.45c-.19-.03-.84-.08-1.6-.08-1.58 0-2.66.97-2.66 2.74v1.52H5.48V8.7h1.79V14h2.13Z" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg className={styles.submitIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4.5 11.5 11.5 4.5M5.75 4.5h5.75v5.75" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className={styles.againIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.5 8h10M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className={styles.confirmMarkIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m3 8.5 3.25 3.25L13 4.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const QUICK_LINKS = [
  {
    key: "call",
    label: `Call ${CONTACT_INFO.phoneDisplay}`,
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

/**
 * Consultation CTA (Section 6 + contact anchor). A blueprint-framed split panel:
 * the left half explains the free 30-minute call and offers direct contact
 * channels from `CONTACT_INFO`; the right half is a borderless fill-in-the-blank
 * note that validates, submits to an optional endpoint, or opens a mailto draft,
 * then swaps into a confirmation note.
 */
export function ConsultationCtaSection() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const focusFormOnReset = useRef(false);

  useEffect(() => {
    if (result) {
      confirmationRef.current?.focus();
      return;
    }

    if (focusFormOnReset.current) {
      focusFormOnReset.current = false;
      const firstField = formRef.current?.elements.namedItem("fullName");
      if (firstField instanceof HTMLElement) firstField.focus();
    }
  }, [result]);

  const errorSummary = buildErrorSummary(errors);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as FieldName;
    const { value } = event.target;

    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const fieldElement = formRef.current?.elements.namedItem(firstInvalid);
      if (fieldElement instanceof HTMLElement) fieldElement.focus();
      return;
    }

    setIsSubmitting(true);

    const fullName = values.fullName.trim();
    let mode: DeliveryMode = "mailto";

    if (CONSULTATION_ENDPOINT) {
      try {
        const response = await fetch(CONSULTATION_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: fullName,
            company: values.company.trim(),
            discussion: values.discussion.trim(),
            contact: values.contact.trim(),
            _subject: `Free consultation request — ${fullName}`,
          }),
        });

        if (!response.ok) {
          throw new Error(`Consultation request failed with status ${response.status}`);
        }

        mode = "endpoint";
      } catch {
        mode = "mailto";
      }
    }

    if (mode === "mailto") {
      window.location.href = buildMailtoUrl(values);
    }

    setResult({
      firstName: fullName.split(/\s+/)[0] || fullName,
      contact: values.contact.trim(),
      mode,
    });
    setIsSubmitting(false);
  }

  function handleReset() {
    focusFormOnReset.current = true;
    setValues(EMPTY_FORM);
    setErrors({});
    setIsSubmitting(false);
    setResult(null);
  }

  return (
    <section id="consultation" className={styles.section} aria-labelledby="consultation-title">
      {/* Legacy #contact links still land on this consultation section. */}
      <span id="contact" className={styles.anchorAlias} aria-hidden="true" />

      <div className={`sectionwidth ${styles.inner}`}>
        <div className={styles.panel}>
          {CORNERS.map((corner) => (
            <span
              key={corner}
              className={styles.crosshair}
              data-corner={corner}
              aria-hidden="true"
            />
          ))}

          <div className={styles.intro}>
            <h2 id="consultation-title" className={styles.heading}>
              <span className={styles.headingLine}>Why your business</span>{" "}
              <span className={cn(styles.headingLine, styles.headingAccent)}>need a website?</span>
            </h2>

            <p className={styles.copy}>
              Book a free 30-minute consultation. If a new build or rebuild isn&apos;t the right
              move yet, we&apos;ll tell you honestly&mdash;and if it is, we&apos;ll map out the
              cleanest path forward.
            </p>

            <div className={styles.bookingAction}>
              <Button
                href={CONTACT_INFO.bookingUrl}
                variant="primary"
                size="lg"
                cursorLabel="Book a free call"
                data-cal-link={CONTACT_INFO.calLink}
                data-cal-config={CAL_MODAL_CONFIG}
              >
                Book a Free 30-Min Call
              </Button>
            </div>

            <ul className={styles.quickLinks} aria-label="Direct contact options">
              {QUICK_LINKS.map(({ key, label, href, cursorLabel, external, Icon }) => (
                <li key={key} className={styles.quickItem}>
                  <a
                    href={href}
                    className={cn(styles.quickLink, "cursor-target")}
                    data-cursor-label={cursorLabel}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.notePane}>
            {result ? (
              <div
                ref={confirmationRef}
                className={styles.confirmation}
                role="status"
                aria-live="polite"
                tabIndex={-1}
              >
                <span className={styles.confirmMark} aria-hidden="true">
                  <CheckIcon />
                </span>
                <p className={styles.greeting}>Thanks, {result.firstName}.</p>

                {result.mode === "endpoint" ? (
                  <p className={styles.confirmText}>
                    Your note is on its way to Vektor Labs. I&apos;ll get back to you at{" "}
                    <strong>{result.contact}</strong> to set up your free 30-minute consultation.
                  </p>
                ) : (
                  <p className={styles.confirmText}>
                    Your email app should now be open with the note ready to send. If nothing
                    opened, email{" "}
                    <a href={CONTACT_INFO.emailHref} className="cursor-target">
                      {CONTACT_INFO.email}
                    </a>{" "}
                    directly and I&apos;ll reply to set up your free 30-minute consultation.
                  </p>
                )}

                <button
                  type="button"
                  className={cn(styles.againButton, "cursor-target")}
                  onClick={handleReset}
                  data-cursor-label="Write another note"
                >
                  Send another note
                  <ArrowRightIcon />
                </button>
              </div>
            ) : (
              <form ref={formRef} className={styles.note} onSubmit={handleSubmit} noValidate>
                <p className={styles.greeting}>Hi Vektor Labs,</p>

                <p className={styles.noteText}>
                  I am{" "}
                  <label className={styles.blank}>
                    <span className="sr-only">Full name</span>
                    <input
                      type="text"
                      name="fullName"
                      className={cn(styles.input, styles.nameInput)}
                      value={values.fullName}
                      onChange={handleChange}
                      placeholder="full name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.fullName)}
                      disabled={isSubmitting}
                      style={{ width: getInputWidth(values.fullName, "full name", 11) }}
                    />
                  </label>
                  , and I am from{" "}
                  <label className={styles.blank}>
                    <span className="sr-only">Company name</span>
                    <input
                      type="text"
                      name="company"
                      className={cn(styles.input, styles.companyInput)}
                      value={values.company}
                      onChange={handleChange}
                      placeholder="company name"
                      autoComplete="organization"
                      aria-invalid={Boolean(errors.company)}
                      disabled={isSubmitting}
                      style={{ width: getInputWidth(values.company, "company name", 14) }}
                    />
                  </label>
                  . I had some concerns and would like to meet you for:
                </p>

                <label className={styles.areaLabel}>
                  <span className="sr-only">What would you like to discuss?</span>
                  <textarea
                    name="discussion"
                    className={styles.noteArea}
                    value={values.discussion}
                    onChange={handleChange}
                    placeholder="describe what you'd like to discuss..."
                    rows={3}
                    aria-invalid={Boolean(errors.discussion)}
                    disabled={isSubmitting}
                  />
                </label>

                <p className={cn(styles.noteText, styles.contactLine)}>
                  You can reach me at{" "}
                  <label className={styles.blank}>
                    <span className="sr-only">Email or phone number</span>
                    <input
                      type="text"
                      name="contact"
                      className={cn(styles.input, styles.contactInput)}
                      value={values.contact}
                      onChange={handleChange}
                      placeholder="email or phone"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.contact)}
                      disabled={isSubmitting}
                      style={{ width: getInputWidth(values.contact, "email or phone", 16) }}
                    />
                  </label>
                  .
                </p>

                {errorSummary && (
                  <p id="consultation-form-error" className={styles.formError} role="alert">
                    {errorSummary}
                  </p>
                )}

                <div className={styles.noteActions}>
                  <Button
                    type="submit"
                    variant="primary"
                    cursorLabel="Send your note"
                    className={styles.submitButton}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Submit"}
                    <ArrowUpRightIcon />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
