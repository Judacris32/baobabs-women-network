"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowUpRight, Loader2 } from "lucide-react";
import { ComingSoon, Field, PasswordInput, SocialButtons, inputCls } from "./fields";

/**
 * Log in form. The UI is complete, but it does not connect to anything yet:
 * on submit it shows a friendly "coming soon" note. Wire it to your auth
 * provider later in handleSubmit.
 */
export default function LoginForm() {
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(false);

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
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const next: Record<string, string> = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Please enter a valid email address.";
    if (mode === "login" && password.length < 8) next.password = "Your password should be at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length === 0) fakeSubmit();
  }

  if (mode === "reset") {
    return (
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <p className="rounded-2xl bg-tint px-4 py-3 text-sm text-body">
          Enter the email you signed up with and we will send you a link to reset your password.
        </p>
        <Field label="Email address" id="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} />
        </Field>
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-on-brand transition-colors duration-500 hover:bg-brand-hover disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Send reset link
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setNotice(false);
            setErrors({});
          }}
          className="mx-auto flex items-center gap-1.5 text-sm font-semibold text-brand-ink transition-colors hover:text-heading"
        >
          <ArrowLeft className="h-4 w-4" /> Back to log in
        </button>
        <ComingSoon show={notice} />
      </form>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field label="Email address" id="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={inputCls} />
        </Field>
        <Field
          label="Password"
          id="password"
          error={errors.password}
          hint={
            <button
              type="button"
              onClick={() => {
                setMode("reset");
                setNotice(false);
                setErrors({});
              }}
              className="text-xs font-semibold text-brand-ink transition-colors hover:text-heading"
            >
              Forgot password?
            </button>
          }
        >
          <PasswordInput id="password" name="password" autoComplete="current-password" placeholder="Your password" />
        </Field>
        <label className="flex items-center gap-2.5 text-sm text-muted">
          <input type="checkbox" name="remember" className="h-4 w-4 accent-[var(--brand)]" />
          Keep me logged in
        </label>
        <button
          type="submit"
          disabled={loading}
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-on-brand shadow-[0_14px_30px_-12px_rgb(216_27_125/0.6)] transition-colors duration-500 hover:bg-brand-hover disabled:opacity-70"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Log in
          {!loading && <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />}
        </button>
      </form>
      <SocialButtons onClick={fakeSubmit} />
      <ComingSoon show={notice} />
      <p className="mt-8 text-center text-sm text-muted">
        New to Baobabs?{" "}
        <Link href="/signup" className="font-bold text-brand-ink underline-offset-4 hover:text-heading hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
