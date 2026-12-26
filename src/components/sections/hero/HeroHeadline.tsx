"use client";

import { useEffect, useState } from "react";
import {
  SectionHeading,
  type SectionHeadingContent,
} from "@/components/ui/SectionHeading/SectionHeading";
import styles from "./Hero.module.css";

/**
 * Hero headlines rotate in order: metrics effect in → hold 5s → the same effect
 * reversed out → next headline. The last line of each takes the cobalt accent.
 */
const HEADLINES: readonly SectionHeadingContent[] = [
  {
    text: "Websites that work for your business sales.",
    lines: ["Websites that work", "for your business sales."],
    mobileLines: ["Websites that work", "for your  sales."],
  },
  {
    text: "Checkout flows that hold when buyers are ready.",
    lines: ["Checkout flows that hold", "when buyers are ready."],
  },
  {
    text: "Booking pages that convert without losing trust.",
    lines: ["Booking pages that convert", "without losing trust."],
  },
  {
    text: "Speed that keeps visitors from leaving early.",
    lines: ["Speed that keeps visitors", "from leaving early."],
  },
  {
    text: "Layouts that clarify what you actually sell.",
    lines: ["Layouts that clarify", "what you actually sell."],
  },
  {
    text: "Systems that stay calm during busy seasons.",
    lines: ["Systems that stay calm", "during busy seasons."],
  },
  {
    text: "Interfaces that guide every mobile click.",
    lines: ["Interfaces that guide", "every mobile click."],
  },
  {
    text: "Architecture that scales with your next hire.",
    lines: ["Architecture that scales", "with your next hire."],
  },
];

/** How long a headline stays fully visible before it rewinds. */
const HOLD_MS = 3000;

type Phase = "in" | "hold" | "out";

/**
 * The canvases are decorative; the active sentence lives in SectionHeading's
 * visually hidden span so the page heading stays readable and non-interactive.
 * Under prefers-reduced-motion TechText skips the effect and never reports an
 * end, so the first headline simply stays put.
 */
export function HeroHeadline() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");

  useEffect(() => {
    if (phase !== "hold") return undefined;
    const timer = window.setTimeout(() => setPhase("out"), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleEffectEnd = () => {
    if (phase === "in") {
      setPhase("hold");
    } else if (phase === "out") {
      setPhase("in");
      setIndex((current) => (current + 1) % HEADLINES.length);
    }
  };

  return (
    <SectionHeading
      key={index}
      as="h1"
      id="hero-title"
      heading={HEADLINES[index]}
      reverse={phase === "out"}
      onEffectEnd={handleEffectEnd}
      className={styles.headline}
    />
  );
}
