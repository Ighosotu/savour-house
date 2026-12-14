"use client";

import { useState, useEffect } from "react";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
  "21:00", "21:30", "22:00",
];

const EMPTY: FormData = {
  fullName: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "2",
  specialRequests: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export default function ReservationForm() {
  const [data, setData] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [confirmation, setConfirmation] = useState<{ reference: string; details: FormData } | null>(null);

  const [today, setToday] = useState("");
  const [maxDate, setMaxDate] = useState("");

  // Compute date constraints on the client only — avoids prerender instability.
  useEffect(() => {
    const now = new Date();
    setToday(now.toISOString().split("T")[0]);
    const max = new Date();
    max.setMonth(max.getMonth() + 3);
    setMaxDate(max.toISOString().split("T")[0]);
  }, []);

  function validate(): FormErrors {
    const e: FormErrors = {};

    if (!data.fullName.trim()) {
      e.fullName = "Please enter your full name.";
    } else if (data.fullName.trim().length < 2) {
      e.fullName = "Name must be at least 2 characters.";
    }

    if (!data.email.trim()) {
      e.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      e.email = "Please enter a valid email address.";
    }

    if (!data.phone.trim()) {
      e.phone = "Please enter your phone number.";
    } else if (data.phone.replace(/[\s\-()+]/g, "").length < 7) {
      e.phone = "Please enter a valid phone number.";
    }

    if (!data.date) {
      e.date = "Please choose a reservation date.";
    } else if (data.date < today) {
      e.date = "Date cannot be in the past.";
    } else if (data.date > maxDate) {
      e.date = "Reservations can only be made up to 3 months in advance.";
    }

    if (!data.time) {
      e.time = "Please select a preferred time.";
    }

    const guests = parseInt(data.guests, 10);
    if (!data.guests || isNaN(guests)) {
      e.guests = "Please select the number of guests.";
    } else if (guests < 1 || guests > 12) {
      e.guests = "Reservations are for 1 to 12 guests. For larger parties, please contact us.";
    }

    return e;
  }

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return; // Prevent duplicate submission

    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length > 0) {
      const first = Object.keys(e2)[0];
      const el = document.getElementById(`field-${first}`);
      el?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      const body = await res.json();
      setConfirmation({ reference: body.reference, details: { ...data } });
      setStatus("success");
      setData(EMPTY);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success" && confirmation) {
    return (
      <div className="bg-cream-light border border-gold/30 p-8 lg:p-12 text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-forest flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gold" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <div className="eyebrow mb-3">Request Received</div>
        <h2 className="font-serif text-3xl sm:text-4xl text-forest leading-tight font-medium">
          Thank you, {confirmation.details.fullName.split(" ")[0]}.
        </h2>
        <p className="mt-4 text-charcoal-muted leading-relaxed max-w-md mx-auto">
          Your reservation request has been received. Our team will review it and confirm by email
          within 24 hours. This is a portfolio demonstration — no real booking has been made.
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-left bg-cream p-6 border border-cream-dark max-w-md mx-auto">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Reference</dt>
            <dd className="mt-1 font-serif text-forest text-sm">{confirmation.reference}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Guests</dt>
            <dd className="mt-1 font-serif text-forest text-sm">{confirmation.details.guests}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Date</dt>
            <dd className="mt-1 font-serif text-forest text-sm">
              {new Date(confirmation.details.date).toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Time</dt>
            <dd className="mt-1 font-serif text-forest text-sm">{confirmation.details.time}</dd>
          </div>
        </dl>

        <button
          onClick={() => {
            setStatus("idle");
            setConfirmation(null);
          }}
          className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-forest border-b border-gold pb-1 hover:text-gold transition-colors"
        >
          Make Another Reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:gap-7 max-w-2xl mx-auto">
      <Field label="Full Name" required error={errors.fullName}>
        <input
          id="field-fullName"
          type="text"
          autoComplete="name"
          value={data.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          className={inputClass(errors.fullName)}
          placeholder="e.g. Adaeze Okonkwo"
          disabled={status === "submitting"}
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Email Address" required error={errors.email}>
          <input
            id="field-email"
            type="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass(errors.email)}
            placeholder="you@example.com"
            disabled={status === "submitting"}
          />
        </Field>
        <Field label="Phone Number" required error={errors.phone}>
          <input
            id="field-phone"
            type="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass(errors.phone)}
            placeholder="+234 ..."
            disabled={status === "submitting"}
          />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Reservation Date" required error={errors.date}>
          <input
            id="field-date"
            type="date"
            min={today}
            max={maxDate}
            value={data.date}
            onChange={(e) => update("date", e.target.value)}
            className={inputClass(errors.date)}
            disabled={status === "submitting"}
          />
        </Field>
        <Field label="Preferred Time" required error={errors.time}>
          <select
            id="field-time"
            value={data.time}
            onChange={(e) => update("time", e.target.value)}
            className={inputClass(errors.time)}
            disabled={status === "submitting"}
          >
            <option value="">Select a time…</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Number of Guests" required error={errors.guests}>
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, "9-12"].map((n) => {
            const value = typeof n === "number" ? String(n) : "9-12";
            const active = data.guests === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => update("guests", value)}
                disabled={status === "submitting"}
                className={`min-w-[3rem] h-12 px-3 text-sm font-medium border transition-all ${
                  active
                    ? "bg-forest text-cream border-forest"
                    : "bg-transparent text-charcoal-muted border-cream-dark hover:border-forest hover:text-forest"
                }`}
                aria-pressed={active}
              >
                {n}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-charcoal-muted">
          For parties larger than 12, please{" "}
          <a href="/contact" className="text-forest underline hover:text-gold">
            contact us
          </a>{" "}
          directly.
        </p>
      </Field>

      <Field label="Special Requests" optional>
        <textarea
          id="field-specialRequests"
          rows={4}
          value={data.specialRequests}
          onChange={(e) => update("specialRequests", e.target.value)}
          className={inputClass()}
          placeholder="Dietary needs, accessibility, celebrations, seating preferences…"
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
              <Spinner /> Submitting…
            </>
          ) : (
            "Request Reservation"
          )}
        </button>
        <p className="mt-3 text-xs text-charcoal-muted">
          This is a portfolio demonstration form. Your request will be acknowledged but no real
          booking will be made.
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
  optional,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block mb-2">
        <span className="text-xs uppercase tracking-[0.18em] font-semibold text-forest">
          {label}
          {required && <span className="text-terracotta ml-1">*</span>}
          {optional && <span className="text-charcoal-muted ml-1.5 font-normal">(optional)</span>}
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
