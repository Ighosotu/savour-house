"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMPTY: FormData = { name: "", email: "", subject: "", message: "" };

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [data, setData] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  function validate(): FormErrors {
    const e: FormErrors = {};

    if (!data.name.trim()) {
      e.name = "Please enter your name.";
    } else if (data.name.trim().length < 2) {
      e.name = "Name must be at least 2 characters.";
    }

    if (!data.email.trim()) {
      e.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      e.email = "Please enter a valid email address.";
    }

    if (!data.subject.trim()) {
      e.subject = "Please add a subject.";
    } else if (data.subject.trim().length < 3) {
      e.subject = "Subject must be at least 3 characters.";
    }

    if (!data.message.trim()) {
      e.message = "Please write your message.";
    } else if (data.message.trim().length < 10) {
      e.message = "Message must be at least 10 characters.";
    }

    return e;
  }

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length > 0) {
      const first = Object.keys(e2)[0];
      document.getElementById(`cfield-${first}`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong.");
      }

      setStatus("success");
      setData(EMPTY);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-cream-light border border-gold/30 p-8 lg:p-10 text-center">
        <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-forest flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <div className="eyebrow mb-3">Message Sent</div>
        <h2 className="font-serif text-2xl sm:text-3xl text-forest leading-tight font-medium">
          Thank you for reaching out.
        </h2>
        <p className="mt-4 text-charcoal-muted text-sm leading-relaxed max-w-md mx-auto">
          Your message has been received. We'll respond by email within 48 hours. This is a
          portfolio demonstration form — no message has actually been delivered.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-forest border-b border-gold pb-1 hover:text-gold transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6">
      <Field label="Your Name" required error={errors.name}>
        <input
          id="cfield-name"
          type="text"
          autoComplete="name"
          value={data.name}
          onChange={(e) => update("name", e.target.value)}
          className={inputClass(errors.name)}
          placeholder="e.g. Adaeze Okonkwo"
          disabled={status === "submitting"}
        />
      </Field>

      <Field label="Email Address" required error={errors.email}>
        <input
          id="cfield-email"
          type="email"
          autoComplete="email"
          value={data.email}
          onChange={(e) => update("email", e.target.value)}
          className={inputClass(errors.email)}
          placeholder="you@example.com"
          disabled={status === "submitting"}
        />
      </Field>

      <Field label="Subject" required error={errors.subject}>
        <input
          id="cfield-subject"
          type="text"
          value={data.subject}
          onChange={(e) => update("subject", e.target.value)}
          className={inputClass(errors.subject)}
          placeholder="What's this about?"
          disabled={status === "submitting"}
        />
      </Field>

      <Field label="Message" required error={errors.message}>
        <textarea
          id="cfield-message"
          rows={6}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          className={inputClass(errors.message)}
          placeholder="Tell us how we can help…"
          disabled={status === "submitting"}
        />
      </Field>

      {status === "error" && serverError && (
        <div className="bg-terracotta/10 border border-terracotta/30 text-terracotta p-4 text-sm" role="alert">
          {serverError}
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <Spinner /> Sending…
            </>
          ) : (
            "Send Message"
          )}
        </button>
        <p className="mt-3 text-xs text-charcoal-muted">
          Portfolio demonstration form — no real message will be delivered.
        </p>
      </div>
    </form>
  );
}

function inputClass(error?: string) {
  return `w-full bg-cream-light border ${
    error ? "border-terracotta" : "border-cream-dark"
  } px-4 py-3 text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none focus:border-gold focus:bg-cream transition-colors disabled:opacity-60 disabled:cursor-not-allowed`;
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block mb-2">
        <span className="text-xs uppercase tracking-[0.18em] font-semibold text-forest">
          {label}
          {required && <span className="text-terracotta ml-1">*</span>}
        </span>
      </label>
      {children}
      {error && (
        <p className="mt-2 text-xs text-terracotta flex items-center gap-1.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
