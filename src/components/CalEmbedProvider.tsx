"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { CURSOR_SYNC_EVENT, NATIVE_CURSOR_ATTR } from "@/components/ui/TargetCursor/TargetCursor";

/**
 * Devices that get the Cal.com popup modal: desktop-width screens with a fine
 * (mouse/trackpad) pointer. Tablets, phones and narrow windows instead follow
 * each booking button's `href` straight to the live Cal.com page.
 */
const DESKTOP_MODAL_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

/**
 * Lightweight, render-less Cal.com initializer mounted once in the root layout.
 *
 * - On desktop the official embed loads and every `[data-cal-link]` button opens
 *   the light-mode booking modal. The anchor's native navigation is suppressed
 *   only after the embed script has actually loaded; modifier-clicks (new tab)
 *   and blocked-script cases still follow the `href` to Cal.com.
 * - Below the desktop breakpoint (and on touch-first tablets) the embed is not
 *   loaded and clicks are left to navigate directly to the Cal.com page.
 */
export function CalEmbedProvider() {
  useEffect(() => {
    let active = true;
    let embedRequested = false;
    let calReady = false;
    let cursorSuspended = false;

    const desktop = window.matchMedia(DESKTOP_MODAL_QUERY);

    const markReady = () => {
      calReady = true;
    };

    const ensureEmbed = () => {
      if (embedRequested || !desktop.matches) return;
      embedRequested = true;

      getCalApi().then((cal) => {
        if (!active) return;

        const brandColor = getComputedStyle(document.documentElement)
          .getPropertyValue("--primary")
          .trim();

        cal("ui", {
          theme: "light",
          styles: brandColor ? { branding: { brandColor } } : undefined,
          hideEventTypeDetails: false,
          layout: "month_view",
        });

        const script = document.querySelector<HTMLScriptElement>(
          'script[src*="app.cal.com/embed/embed.js"]',
        );

        if (script) {
          if (script.dataset.calReady === "true") {
            calReady = true;
          } else {
            script.addEventListener("load", markReady, { once: true });
          }
        }
      });
    };

    /**
     * Capture phase (runs before Cal's own document click listener):
     * - Tablet / mobile / touch / narrow windows: stop the event so the embed
     *   never opens a modal, while the anchor's default navigation still takes
     *   the visitor to Cal.com.
     * - Modified clicks (Ctrl/Cmd/Shift/Alt): let the browser open the booking
     *   page in a new tab instead of also popping the modal.
     */
    const handleClickCapture = (event: MouseEvent) => {
      if (event.button !== 0) return;

      const trigger = (event.target as Element | null)?.closest?.("[data-cal-link]");
      if (!trigger) return;

      const modified =
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

      if (modified || !desktop.matches) {
        event.stopPropagation();
      }
    };

    /**
     * Bubble phase (runs after Cal's click listener has queued the modal):
     * on desktop, once the embed is live, cancel the anchor's native navigation
     * so the visitor stays on the page with the popup open.
     */
    const handleClick = (event: MouseEvent) => {
      if (
        !active ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !desktop.matches
      ) {
        return;
      }

      const trigger = (event.target as Element | null)?.closest?.("[data-cal-link]");
      if (!trigger) return;

      if (calReady) event.preventDefault();
    };

    // Cal's modal is a third-party layer; the TargetCursor reticle must never
    // draw over it (its box otherwise lingers on our navbar behind the
    // backdrop). Suspend the reticle via the existing native-cursor hook while
    // a modal box is open and restore it once every box is closed.
    const syncCursor = () => {
      // Cal marks a finished modal `state="closed"`, while the shadow close (×)
      // button hides the host via inline `visibility: hidden` without touching
      // the state attribute — treat both as closed.
      const modalOpen = [...document.querySelectorAll("cal-modal-box")].some(
        (box) =>
          box.getAttribute("state") !== "closed" &&
          (box as HTMLElement).style.visibility !== "hidden",
      );
      const html = document.documentElement;

      if (modalOpen && !cursorSuspended) {
        if (html.hasAttribute(NATIVE_CURSOR_ATTR)) return; // owned by WinterOffer
        html.setAttribute(NATIVE_CURSOR_ATTR, "");
        cursorSuspended = true;
        window.dispatchEvent(new Event(CURSOR_SYNC_EVENT));
      } else if (!modalOpen && cursorSuspended) {
        cursorSuspended = false;
        html.removeAttribute(NATIVE_CURSOR_ATTR);
        window.dispatchEvent(new Event(CURSOR_SYNC_EVENT));
      }
    };

    const observer = new MutationObserver(syncCursor);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["state", "style"],
    });

    const handleBreakpointChange = () => {
      if (desktop.matches) {
        ensureEmbed();
        return;
      }

      // Leaving desktop: close any open desktop modal so the page is usable.
      document.querySelectorAll("cal-modal-box").forEach((box) => {
        const open =
          box.getAttribute("state") !== "closed" &&
          (box as HTMLElement).style.visibility !== "hidden";
        if (open) {
          (box.shadowRoot?.querySelector(".close") as HTMLElement | null)?.click();
        }
      });
      syncCursor();
    };

    ensureEmbed();
    window.addEventListener("click", handleClickCapture, true);
    window.addEventListener("click", handleClick);
    desktop.addEventListener("change", handleBreakpointChange);

    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener("click", handleClickCapture, true);
      window.removeEventListener("click", handleClick);
      desktop.removeEventListener("change", handleBreakpointChange);
      if (cursorSuspended) {
        document.documentElement.removeAttribute(NATIVE_CURSOR_ATTR);
        window.dispatchEvent(new Event(CURSOR_SYNC_EVENT));
      }
    };
  }, []);

  return null;
}
