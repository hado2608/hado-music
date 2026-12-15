"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/**
 * The footer email: clicking it copies the address rather than opening a
 * mail client, and the label says so for a couple of seconds.
 *
 * It is a <button>, not a link, because it no longer navigates — screen
 * readers and keyboards should be told what it actually does. The
 * "Copied!" message is in an aria-live region so it is announced rather
 * than only seen. Anyone who wants to open their mail app still has the
 * "Email me" button on /contact.
 *
 * Both states are stacked in one grid cell with the address sizing it, so
 * the shorter "Copied!" cannot shrink the underline and shift the layout
 * around it.
 */
export function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  /**
   * The Clipboard API is the right path, but it is permission-gated and
   * some embedded or locked-down contexts deny it outright. The old
   * execCommand route is not, so it is worth keeping as a fallback —
   * deprecated, but still the difference between a working button and a
   * dead one. If both fail we say nothing rather than claim a copy that
   * did not happen.
   */
  async function writeToClipboard(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through
    }
    try {
      const el = document.createElement("textarea");
      el.value = text;
      // Off-screen and unfocusable to the eye, but it must be in the
      // document and selectable for execCommand to see it.
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.top = "-9999px";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(el);
      return ok;
    } catch {
      return false;
    }
  }

  async function copy() {
    if (!(await writeToClipboard(site.email))) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address ${site.email}`}
      className={cn("grid cursor-pointer text-left", className)}
    >
      {/*
        The address, invisible, holding the button's width open so the
        shorter "Copied!" cannot shift the layout around it.
      */}
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {site.email}
      </span>
      {/*
        The underline lives here rather than on the button, and
        justify-self-start keeps this span only as wide as whatever it is
        currently showing — so the rule hugs "Copied!" instead of running
        on to where the address used to end.
      */}
      <span
        aria-live="polite"
        className="col-start-1 row-start-1 justify-self-start border-b-2 border-current pb-1"
      >
        {copied ? <em>Copied!</em> : site.email}
      </span>
    </button>
  );
}
