"use client";

import TechText from "@/components/ui/TechText/TechText";
import { cn } from "@/lib/utils";
import styles from "./SectionHeading.module.css";

/* Shared timing for the metrics effect, in seconds. */
const HEADING_LINE_DURATION = 1;
const HEADING_LINE_DELAY = 0.2;
const HEADING_LINE_STAGGER = 0.1;

export interface SectionHeadingContent {
  /** Complete sentence for assistive tech, SEO and the no-JS fallback. */
  text: string;
  /** Balanced visual lines for tablet & desktop. The last line takes the cobalt accent. */
  lines: readonly string[];
  /** Optional phone-specific line breaks; defaults to `lines`. */
  mobileLines?: readonly string[];
}

interface SectionHeadingProps {
  heading: SectionHeadingContent;
  /** Heading level — `h1` for the hero, `h2` for sections. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  /** Blueprint dimension labels next to the guide lines (desktop set only). */
  labels?: boolean;
  /** Rewind the metrics effect instead of playing it in (used by the rotating hero). */
  reverse?: boolean;
  /** Called once when the effect — forward or reversed — finishes on the visible set. */
  onEffectEnd?: () => void;
  /** Wrapper class: size the heading here, e.g. via `max-width` and `--line-h` / `--line-h-mobile`. */
  className?: string;
}

function HeadingLines({
  lines,
  className,
  labels,
  reverse,
  onEffectEnd,
}: {
  lines: readonly string[];
  className: string;
  labels: boolean;
  reverse: boolean;
  onEffectEnd?: () => void;
}) {
  const last = lines.length - 1;

  return (
    <>
      {lines.map((line, index) => (
        <TechText
          key={line}
          text={line}
          className={cn(styles.line, className, index === last && styles.lineAccent)}
          fontWeight={700}
          letterSpacing={-0.03}
          align="center"
          accentColor="var(--primary)"
          intro="metrics"
          introDuration={HEADING_LINE_DURATION}
          introDelay={HEADING_LINE_DELAY + index * HEADING_LINE_STAGGER}
          reverse={reverse}
          onEffectEnd={index === last ? onEffectEnd : undefined}
          labels={labels}
          specks={0}
          /* Display-only: no pointer lens, drag or click feedback (reveal="off" also disables sweep). */
          reveal="off"
          sweep
          draggable={false}
          clickKick={false}
          selection={false}
        />
      ))}
    </>
  );
}

/**
 * Shared heading for sections and the hero. TechText draws one line per canvas, so
 * headings are passed as balanced lines with a full sentence for screen readers,
 * SEO and the no-JS fallback. Line boxes are fixed (`--line-h`), so the heading
 * never shifts while the effect plays.
 */
export function SectionHeading({
  heading,
  as: Tag = "h2",
  id,
  labels = true,
  reverse = false,
  onEffectEnd,
  className,
}: SectionHeadingProps) {
  const mobileLines = heading.mobileLines ?? heading.lines;

  return (
    <Tag id={id} className={cn(styles.heading, className)}>
      <span className="sr-only">{heading.text}</span>

      <span className={styles.lines} aria-hidden="true">
        <HeadingLines
          lines={heading.lines}
          className={styles.lineDesktop}
          labels={labels}
          reverse={reverse}
          onEffectEnd={onEffectEnd}
        />
        <HeadingLines
          lines={mobileLines}
          className={styles.lineMobile}
          labels={false}
          reverse={reverse}
          onEffectEnd={onEffectEnd}
        />
      </span>

      <noscript>
        <span className={cn("heading-display", styles.fallback)}>{heading.text}</span>
      </noscript>
    </Tag>
  );
}
