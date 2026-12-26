"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import SnowCap from "@/components/ui/SnowCap/SnowCap";
import {
  CURSOR_SYNC_EVENT,
  NATIVE_CURSOR_ATTR,
} from "@/components/ui/TargetCursor/TargetCursor";
import { cn } from "@/lib/utils";
import styles from "./WinterOffer.module.css";

/**
 * The frost shader is only needed once the offer is opened, so its WebGL code is
 * split out of the initial bundle and mounted on demand (SSR is skipped — the
 * effect needs a real canvas/WebGL2 context).
 */
const FrostedWindow = dynamic(() => import("@/components/ui/FrostedWindow/FrostedWindow"), {
  ssr: false,
  loading: () => (
    <div className={styles.frostLoading} aria-hidden="true">
      <span className={styles.frostLoadingText}>Defrosting your offer…</span>
    </div>
  ),
});

const COUPON_IMAGE = "/coupon/coupon.png";
const DIALOG_ID = "winter-offer-dialog";
const TITLE_ID = "winter-offer-title";
const DESC_ID = "winter-offer-desc";
const CORNERS = ["tl", "tr", "bl", "br"] as const;

let couponPreloaded = false;
let frostPreloaded = false;

/** Warm the coupon image ahead of opening so the frost paints on the first frame. */
function preloadCoupon() {
  if (couponPreloaded || typeof window === "undefined") return;
  couponPreloaded = true;
  const image = new window.Image();
  image.decoding = "async";
  image.src = COUPON_IMAGE;
}

/** Pull the WebGL frost chunk in parallel with the image, on hover/focus, before the click. */
function preloadFrost() {
  if (frostPreloaded || typeof window === "undefined") return;
  frostPreloaded = true;
  void import("@/components/ui/FrostedWindow/FrostedWindow");
}

function warmOffer() {
  preloadCoupon();
  preloadFrost();
}

function SnowflakeIcon() {
  return (
    <svg className={styles.triggerIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M8 1.5v13M2.37 4.75l11.26 6.5M13.63 4.75 2.37 11.25M6.25 2.5 8 4.25l1.75-1.75M6.25 13.5 8 11.75l1.75 1.75M2.6 6.75 5 6.1l-.15-2.45M13.4 9.25 11 9.9l.15 2.45M13.4 6.75 11 6.1l.15-2.45M2.6 9.25 5 9.9l-.15 2.45"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className={styles.closeIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m3.5 3.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg className={styles.claimIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M2.5 8h10M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Seasonal floating offer. A snow-capped "Winter 20% off" trigger sits in the
 * bottom-right corner; opening it frosts the page behind and reveals the coupon
 * card, whose artwork is rendered through the interactive FrostedWindow canvas
 * (brush or tap the frost to melt it away).
 */
export function WinterOffer() {
  const [isOpen, setIsOpen] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [quality, setQuality] = useState(0.8);

  const open = useCallback(() => {
    warmOffer();
    // Phones and touch devices render fewer blur/frost texels — visually identical at
    // the card's CSS size, materially lighter on the GPU and battery.
    const light = window.matchMedia("(max-width: 640px), (pointer: coarse)").matches;
    setQuality(light ? 0.6 : 0.8);
    setCleaned(false);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  // Scroll lock, initial focus, Escape to dismiss and a simple Tab focus trap.
  useEffect(() => {
    if (!isOpen) return undefined;

    const dialog = dialogRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // Hand the pointer back to the OS cursor while the dialog is up; TargetCursor
    // suspends itself and re-locks its reticle when the attribute is removed.
    document.documentElement.setAttribute(NATIVE_CURSOR_ATTR, "");
    window.dispatchEvent(new Event(CURSOR_SYNC_EVENT));
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      document.documentElement.removeAttribute(NATIVE_CURSOR_ATTR);
      window.dispatchEvent(new Event(CURSOR_SYNC_EVENT));
    };
  }, [isOpen, close]);

  const handleBackdropPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <div
        className={styles.dock}
        aria-hidden={isOpen || undefined}
        inert={isOpen ? true : undefined}
      >
        <SnowCap
          className={styles.snowHost}
          theme="light"
          depth={10}
          overhang={4}
          buildTime={1.6}
          lumpiness={0.55}
          variation={1.6}
          flakes
          trigger="hover"
          radius={0}
          disabled={isOpen}
        >
          <button
            ref={triggerRef}
            type="button"
            className={cn(styles.trigger, "cursor-target")}
            onClick={open}
            onPointerEnter={warmOffer}
            onFocus={warmOffer}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            aria-controls={DIALOG_ID}
            data-cursor-label="Winter offer"
          >
            <SnowflakeIcon />
            <span>Winter 20% off</span>
          </button>
        </SnowCap>
      </div>

      {isOpen && (
        <div
          className={styles.overlay}
          role="presentation"
          onPointerDown={handleBackdropPointerDown}
        >
          <div
            ref={dialogRef}
            id={DIALOG_ID}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={TITLE_ID}
            aria-describedby={DESC_ID}
            tabIndex={-1}
          >
            {CORNERS.map((corner) => (
              <span
                key={corner}
                className={styles.crosshair}
                data-corner={corner}
                aria-hidden="true"
              />
            ))}

            <header className={styles.head}>
              <div className={styles.headCopy}>
                <p className={styles.eyebrow}>
                  <span className={styles.eyebrowMark} aria-hidden="true" />
                  Limited winter offer
                </p>
                <h2 id={TITLE_ID} className={styles.title}>
                  Winter 20% off
                </h2>
              </div>

              <button
                ref={closeRef}
                type="button"
                className={cn(styles.close, "cursor-target")}
                onClick={close}
                aria-label="Close winter offer"
                data-cursor-label="Close offer"
              >
                <CloseIcon />
              </button>
            </header>

            <div
              className={styles.stage}
              onPointerMove={() => {
                if (!cleaned) setCleaned(true);
              }}
              onPointerDown={() => {
                if (!cleaned) setCleaned(true);
              }}
            >
              {/* Starts fully frosted (no intro reveal): the coupon only appears as
                  the visitor cleans the ice. Padding the frost values keeps the
                  artwork hidden until it is actually brushed away. */}
              <FrostedWindow
                image={COUPON_IMAGE}
                className={styles.frost}
                quality={quality}
                introDuration={0}
                frost={0.46}
                strength={1.4}
                contrast={3.2}
                tintStrength={1}
                haze={1}
                opacity={1}
              />
              <p
                className={cn(styles.frostHint, cleaned && styles.frostHintHidden)}
                aria-hidden="true"
              >
                <SnowflakeIcon />
                Clean the frost to reveal your code
              </p>
            </div>

            <footer className={styles.foot}>
              <p id={DESC_ID} className={styles.hint}>
                <span className={styles.hintGesture}>Clean the frost</span> with your cursor or
                finger to reveal your 20% off coupon code.
              </p>
              <Link
                href="/#contact"
                className={cn("btn btn-primary", styles.claim, "cursor-target")}
                onClick={close}
                data-cursor-label="Claim 20% off"
              >
                Claim 20% off
                <ArrowRightIcon />
              </Link>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

export default WinterOffer;
