"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

/** cookie-consent-01 style, minimal */
export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem("ogh-cookie-ok")) setShow(true);
    } catch {
      /* ignore */
    }
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-[4.5rem] z-[60] p-4 md:bottom-0 md:pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-border bg-background p-4 shadow-xl sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
        <p className="text-sm text-muted-foreground">
          We use basic cookies and similar tools to run this site. See our{" "}
          <Link
            href="/privacy"
            className="text-primary underline-offset-2 hover:underline"
          >
            privacy policy
          </Link>
          .
        </p>
        <button
          type="button"
          className="h-10 shrink-0 rounded-lg bg-primary px-5 text-sm text-primary-foreground hover:bg-primary/90"
          onClick={() => {
            try {
              localStorage.setItem("ogh-cookie-ok", "1");
            } catch {
              /* ignore */
            }
            setShow(false);
          }}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
