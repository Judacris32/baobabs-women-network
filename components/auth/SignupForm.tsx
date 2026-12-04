"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Building2, Check, GraduationCap, Loader2, Users } from "lucide-react";
import { ComingSoon, Field, PasswordInput, SocialButtons, inputCls } from "./fields";

const ROLES = [
  { id: "mentee", label: "Mentee", copy: "I want to learn and grow", icon: GraduationCap },
  { id: "mentor", label: "Mentor", copy: "I want to guide others", icon: Users },
  { id: "partner", label: "Partner", copy: "I represent an organisation", icon: Building2 },
] as const;

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}
const LEVELS = ["Too short", "Weak", "Fair", "Good", "Strong"];

/**
 * Sign up form. The UI is complete, but it does not connect to anything yet:
 * on submit it shows a friendly "coming soon" note. Wire it to your auth
 * provider later in handleSubmit.
 */
export default function SignupForm() {
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("mentee");
  const [pw, setPw] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(false);
  const score = useMemo(() => strength(pw), [pw]);

  function fakeSubmit() {
    setLoading(true);
    setNotice(false);
    window.setTimeout(() => {
      setLoading(false);
      setNotice(true);
    }, 900);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (String(d.get("name") ?? "").trim().length < 2) next.name = "Please tell us your full name.";
    if (!/^\S+@\S+\.\S+$/.test(String(d.get("email") ?? "").trim())) next.email = "Please enter a valid email address.";
    if (pw.length < 8) next.password = "Use at least 8 characters.";
    if (String(d.get("confirm") ?? "") !== pw) next.confirm = "The passwords don't match.";
    if (!d.get("terms")) next.terms = "Please agree to the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length === 0) fakeSubmit();
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-heading">I am joining as a</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ROLES.map((r) => {
              const active = role === r.id;
              return (
                <label
                  key={r.id}
                  className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 transition-all duration-300 ${
                    active ? "border-brand bg-tint shadow-soft" : "border-line-strong bg-page hover:border-heading"
                  }`}
                >
                  <input type="radio" name="role" value={r.id} checked={active} onChange={() => setRole(r.id)} className="sr-only" />
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? "bg-brand text-on-brand" : "bg-tint text-heading"}`}>
                    <r.icon className="h-5 w-5" />
                  </span>
                  <span className="mt-3 font-display text-lg font-semibold text-heading">{r.label}</span>
                  <span className="text-xs text-muted">{r.copy}</span>
                  {active && (
                    <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-on-brand">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Full name" id="name" error={errors.name}>
            <input id="name" name="name" autoComplete="name" placeholder="Your full name" className={inputCls} />
          </Field>
          <Field label="Email address" id="email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} />
          </Field>
        </div>

        <Field label="Password" id="password" error={errors.password}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />
          <div className="mt-2.5 flex items-center gap-3" aria-live="polite">
            <div className="flex flex-1 gap-1.5">
              {[1, 2, 3, 4].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    pw && score >= n ? (score <= 1 ? "bg-magenta" : score === 2 ? "bg-gold" : "bg-[#2e9e6b]") : "bg-line"
                  }`}
                />
              ))}
            </div>
            <span className="w-16 text-right text-xs font-semibold text-muted">{pw ? LEVELS[score] : ""}</span>
          </div>
        </Field>

        <Field label="Confirm password" id="confirm" error={errors.confirm}>
          <PasswordInput id="confirm" name="confirm" autoComplete="new-password" placeholder="Type it again" />
        </Field>

        <div>
          <label className="flex items-start gap-2.5 text-sm text-muted">
            <input type="checkbox" name="terms" className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]" />
            <span>
              I agree to the Baobabs Women Network terms and privacy policy, and I am happy to receive updates about my account.
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1.5 text-xs font-semibold text-brand-ink" role="alert">
              {errors.terms}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-on-brand shadow-[0_14px_30px_-12px_rgb(216_27_125/0.6)] transition-colors duration-500 hover:bg-brand-hover disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Create my account
          {!loading && <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />}
        </button>
      </form>
      <SocialButtons onClick={fakeSubmit} />
      <ComingSoon show={notice} />
      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-brand-ink underline-offset-4 hover:text-heading hover:underline">
          Log in
        </Link>
      </p>
      <p className="mt-2 text-center text-xs text-muted">
        Looking to join a cohort?{" "}
        <Link href="/join" className="font-semibold text-brand-ink underline-offset-4 hover:text-heading hover:underline">
          Apply to the network
        </Link>
      </p>
    </>
  );
}
