"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";

const FIELDS_OF_INTEREST = [
  "Technology",
  "Business",
  "Finance",
  "Entrepreneurship",
  "Leadership",
  "Creative Arts",
  "Media",
  "Academia",
  "Other",
];

const HEARD_FROM = [
  "Instagram",
  "LinkedIn",
  "Twitter / X",
  "Friend or referral",
  "An event",
  "Search / Google",
  "Other",
];

const AGE_RANGES = ["Under 18", "18 to 24", "25 to 34", "35 and above"];

const inputClasses =
  "w-full rounded-2xl border border-line-strong bg-page px-4 py-3.5 text-[0.95rem] text-heading placeholder:text-muted/70 transition-colors duration-300 focus:border-brand focus:outline-none focus:ring-4 focus:ring-[rgb(216_27_125/0.15)]";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-semibold text-heading"
      >
        {label}
        {required && <span className="text-brand-ink"> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function ApplyForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;

    const data = new FormData(formRef.current);
    const fullName = String(data.get("fullName") ?? "").trim();
    setFirstName(fullName.split(" ")[0] || "");

    setSubmitting(true);

    // NOTE: this is a placeholder submission — it doesn't send the
    // application anywhere yet. Swap this block for a real POST (a
    // `/api/apply` route wired to email/a database, a form backend like
    // Formspree, or a Google Sheet/Airtable integration) before this goes
    // live, so applications are actually captured somewhere.
    await new Promise((resolve) => setTimeout(resolve, 900));

    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-xl rounded-[2rem] border border-line bg-card p-10 text-center shadow-lift sm:p-14"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-tint text-brand-ink">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="font-display mt-6 text-2xl text-heading sm:text-3xl">
          {firstName ? `Thank you, ${firstName}.` : "Application received."}
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted">
          We&apos;ve got your application. Someone on our team reads every application
          personally, so please give us up to two weeks to get back to you.
          It&apos;s worth the wait.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition-colors duration-500 hover:bg-brand-hover"
        >
          Back to Home
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
    );
  }

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-[2rem] border border-line bg-card p-7 shadow-lift sm:p-12"
    >
      <div>
        <p className="font-display text-2xl text-heading">About You</p>
        <p className="mt-1 text-sm text-muted">
          Let&apos;s start with the basics.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field label="Full Name" htmlFor="fullName" required>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              placeholder="Your full name"
              className={inputClasses}
            />
          </Field>
        </div>

        <Field label="Email Address" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className={inputClasses}
          />
        </Field>

        <Field label="Phone Number" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Include your country code"
            className={inputClasses}
          />
        </Field>

        <Field label="Age Range" htmlFor="ageRange" required>
          <select
            id="ageRange"
            name="ageRange"
            required
            defaultValue=""
            className={inputClasses}
          >
            <option value="" disabled>
              Select an age range
            </option>
            {AGE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </Field>

        <Field label="City / Location" htmlFor="location" required>
          <input
            id="location"
            name="location"
            type="text"
            required
            placeholder="City, country"
            className={inputClasses}
          />
        </Field>
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <p className="font-display text-2xl text-heading">Your Interests</p>
        <p className="mt-1 text-sm text-muted">
          Help us match you with the right mentors and cohort.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Field of Interest" htmlFor="fieldOfInterest" required>
          <select
            id="fieldOfInterest"
            name="fieldOfInterest"
            required
            defaultValue=""
            className={inputClasses}
          >
            <option value="" disabled>
              Choose a field
            </option>
            {FIELDS_OF_INTEREST.map((field) => (
              <option key={field} value={field}>
                {field}
              </option>
            ))}
          </select>
        </Field>

        <Field label="How did you hear about us?" htmlFor="heardFrom">
          <select
            id="heardFrom"
            name="heardFrom"
            defaultValue=""
            className={inputClasses}
          >
            <option value="" disabled>
              Select one
            </option>
            {HEARD_FROM.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field
            label="Why do you want to join Baobabs Women Network?"
            htmlFor="motivation"
            required
          >
            <textarea
              id="motivation"
              name="motivation"
              required
              rows={5}
              placeholder="Tell us a little about where you are, and where you're trying to go..."
              className={`${inputClasses} resize-none`}
            />
          </Field>
        </div>
      </div>

      <label className="mt-8 flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]"
        />
        I agree to be contacted by Baobabs Women Network about my application.
      </label>

      <div className="mt-8 flex flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="h-4 w-4 text-brand-ink" />
          Your information stays private and is never shared.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-on-brand transition-colors duration-500 hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Application
              <ArrowUpRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </motion.form>
  );
}
