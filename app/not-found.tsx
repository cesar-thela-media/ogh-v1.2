import Link from "next/link";
import { site } from "@/lib/content/site";

export default function NotFound() {
  return (
    <section className="border-b border-primary/20 bg-primary text-primary-foreground">
      <div className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-8">
        <p className="text-xs tracking-[0.2em] text-accent uppercase">404</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-primary-foreground/80">
          That page may have moved. Browse homes or call us.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            Home
          </Link>
          <Link
            href="/for-sale"
            className="rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm text-primary-foreground"
          >
            For sale
          </Link>
          <a
            href={site.phoneHref}
            className="rounded-full border border-primary-foreground/40 px-5 py-2.5 text-sm text-primary-foreground"
          >
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
