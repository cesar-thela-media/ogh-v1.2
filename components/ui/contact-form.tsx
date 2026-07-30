"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Labels = {
  name: string;
  email: string;
  phone: string;
  message: string;
  submit: string;
};

const defaultLabels: Labels = {
  name: "Your Name",
  email: "Your Email",
  phone: "Phone (optional)",
  message: "How can we help?",
  submit: "Send Message",
};

export function ContactForm({
  labels = defaultLabels,
  source = "contact",
  formType = "contact",
}: {
  labels?: Partial<Labels>;
  source?: string;
  formType?: "contact" | "schedule" | "newsletter" | "tour";
}) {
  const l = { ...defaultLabels, ...labels };
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    const fd = new FormData(e.currentTarget);
    const body = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      message: String(fd.get("message") || ""),
      source,
      formType,
    };
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setError(data.error || "Something went wrong. Please call us.");
        return;
      }
      setStatus("ok");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please call (361) 765-8888.");
    }
  }

  if (status === "ok") {
    return (
      <div className="rounded-xl border border-border bg-secondary/50 p-6 sm:p-8">
        <p className="font-display text-xl text-foreground sm:text-2xl">
          Thank you. We received your message.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          We&apos;ll be in touch shortly. Or call{" "}
          <a href="tel:+13617658888" className="text-primary hover:underline">
            (361) 765-8888
          </a>
          .
        </p>
        <Button
          type="button"
          variant="ghost"
          className="mt-6 px-0"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name" className="text-sm font-normal">
          {l.name}
        </Label>
        <Input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="h-10 shadow-xs"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="text-sm font-normal">
          {l.email}
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-10 shadow-xs"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="phone" className="text-sm font-normal">
          {l.phone}
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className="h-10 shadow-xs"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="message" className="text-sm font-normal">
          {l.message}
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          className="min-h-[120px] resize-y shadow-xs"
        />
      </div>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <Button
        type="submit"
        disabled={status === "loading"}
        className="mt-1 h-auto w-fit rounded-lg px-5 py-2.5"
      >
        {status === "loading" ? "Sending…" : l.submit}
      </Button>
    </form>
  );
}
