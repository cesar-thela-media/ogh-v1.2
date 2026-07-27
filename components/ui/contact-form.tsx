"use client";

import { useState } from "react";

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
}: {
  labels?: Partial<Labels>;
  source?: string;
}) {
  const l = { ...defaultLabels, ...labels };
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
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

  const fieldClass =
    "w-full border border-[var(--color-driftwood)]/30 bg-[var(--color-secondary)] px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:outline-none focus:border-[var(--color-accent)] transition-colors";

  if (status === "ok") {
    return (
      <div className="rounded-sm border border-[var(--color-accent)]/40 bg-[var(--color-sand-50)] p-8">
        <p className="font-display text-2xl text-[var(--color-primary)]">
          Thank you — we received your message.
        </p>
        <p className="mt-3 text-[var(--color-ink)]/75">
          One of our representatives will be in touch shortly. Or call us now
          at{" "}
          <a
            href="tel:+13617658888"
            className="text-[var(--color-accent)] hover:underline"
          >
            (361) 765-8888
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm uppercase tracking-[0.22em] text-[var(--color-primary)] hover:text-[var(--color-accent)]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div>
        <label
          htmlFor="name"
          className="block text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)] mb-2"
        >
          {l.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={fieldClass}
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)] mb-2"
        >
          {l.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
        />
      </div>
      <div>
        <label
          htmlFor="phone"
          className="block text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)] mb-2"
        >
          {l.phone}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={fieldClass}
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-xs uppercase tracking-[0.22em] text-[var(--color-driftwood)] mb-2"
        >
          {l.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${fieldClass} resize-y min-h-[120px]`}
        />
      </div>
      {error ? (
        <p className="text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-3 bg-[var(--color-primary)] px-7 py-4 text-sm uppercase tracking-[0.22em] text-[var(--color-secondary)] hover:bg-[var(--color-ocean)] transition-colors disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : l.submit}
        <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
