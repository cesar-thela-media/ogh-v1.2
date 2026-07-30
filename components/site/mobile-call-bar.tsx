"use client";

import { site } from "@/lib/content/site";
import { Phone } from "lucide-react";
import Link from "next/link";

/** Persistent mobile CTA - phone is primary, contact secondary */
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <a
          href={site.phoneHref}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm text-primary-foreground"
        >
          <Phone size={16} />
          Call {site.phone}
        </a>
        <Link
          href="/contact"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-border text-sm"
        >
          Message
        </Link>
      </div>
    </div>
  );
}
