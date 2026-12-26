import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

interface CommonProps {
  /** Visual treatment: solid cobalt or outlined neutral. */
  variant?: ButtonVariant;
  /** `lg` is the larger hero / section-CTA size. */
  size?: ButtonSize;
  /** Add the `.cursor-target` hook so TargetCursor locks onto this button. */
  cursorTarget?: boolean;
  /** Optional short caption shown above the button while the reticle is locked. */
  cursorLabel?: string;
  /** Cal.com event slug — on desktop, clicking opens the Cal modal via the embed. */
  "data-cal-link"?: string;
  /** JSON config for the Cal modal, e.g. `{"layout":"month_view"}`. */
  "data-cal-config"?: string;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = CommonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/**
 * Shared CTA primitive. Renders a `<button>`, a `next/link` for internal routes,
 * or an `<a>` for hashes / external URLs, and opts into TargetCursor by default.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    cursorTarget = true,
    cursorLabel,
    "data-cal-link": calLink,
    "data-cal-config": calConfig,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    "btn",
    "border-dashed",
    variant === "primary" ? "btn-primary border-primary" : "btn-secondary border-gray-800  hover:border-primary",
    size === "lg" && "btn-lg",
    cursorTarget && "cursor-target",
    className,
  );

  const cursorAttrs = cursorLabel ? { "data-cursor-label": cursorLabel } : {};
  const calAttrs = calLink
    ? { "data-cal-link": calLink, ...(calConfig ? { "data-cal-config": calConfig } : {}) }
    : {};

  if (rest.href !== undefined) {
    const { href, ...anchorRest } = rest;

    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...cursorAttrs} {...calAttrs} {...anchorRest}>
          {children}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...cursorAttrs} {...calAttrs} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...cursorAttrs} {...rest}>
      {children}
    </button>
  );
}
