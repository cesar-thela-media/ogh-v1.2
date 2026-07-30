import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import { privacyPage } from "@/lib/content/live-pages";
import { site } from "@/lib/content/site";
import Link from "next/link";

export const metadata = {
  title: `Privacy | ${site.name}`,
  description: "How we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        title={privacyPage.title}
        body="How we collect, use, and protect your information."
        crumbs={[{ href: "/", label: "Home" }, { label: "Privacy" }]}
        actions={
          <Link
            href="/contact"
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            Contact us
          </Link>
        }
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
        <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          <div className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {privacyPage.body}
          </div>
        </article>
      </section>
      <SiteCtaBand />
    </>
  );
}
