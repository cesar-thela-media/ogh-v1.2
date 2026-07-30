"use client";

import PageHeader from "@/components/site/page-header";
import SiteCtaBand from "@/components/site/cta-band";
import AssociationsStrip from "@/components/site/associations-strip";
import { ContactForm } from "@/components/ui/contact-form";
import { contactCopy, site } from "@/lib/content/site";
import { media } from "@/lib/content/media";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";

/** contact-04: navy panel + form card, then associations + CTA */
export default function ContactPage() {
  return (
    <>
      <PageHeader
        tone="navy"
        eyebrow="Get in touch"
        title={contactCopy.title}
        body={contactCopy.body}
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        actions={
          <a
            href={site.phoneHref}
            className="rounded-full bg-background px-5 py-2.5 text-sm text-foreground"
          >
            Call {site.phone}
          </a>
        }
      />

      <section className="overflow-hidden py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col items-stretch gap-6 rounded-2xl bg-primary p-6 md:flex-row md:p-10 lg:gap-10 lg:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-1 flex-col gap-6 text-primary-foreground"
            >
              <Badge className="w-fit bg-background text-foreground">
                Coastal Bend
              </Badge>
              <h2 className="font-display text-3xl md:text-4xl">
                Tours, lots, or a full custom build.
              </h2>
              <p className="text-primary-foreground/70">
                Serving {site.serviceLine}. We&apos;re ready when you are.
              </p>
              <div className="relative aspect-[16/10] max-w-sm overflow-hidden rounded-xl bg-primary-foreground/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={media.cta.src}
                  alt=""
                  className="absolute inset-0 size-full max-h-none max-w-none object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 text-sm">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-3 hover:opacity-90"
                >
                  <Phone size={18} />
                  {site.phone}
                </a>
                <p className="inline-flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0" />
                  {site.serviceLine}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="w-full max-w-md rounded-xl bg-background p-6 md:p-8"
            >
              <p className="mb-4 font-display text-2xl text-foreground">
                Send a message
              </p>
              <ContactForm labels={contactCopy.fields} source="contact" />
            </motion.div>
          </div>
        </div>
      </section>

      <AssociationsStrip />
      <SiteCtaBand title="Prefer to call?" body={contactCopy.body} />
    </>
  );
}
