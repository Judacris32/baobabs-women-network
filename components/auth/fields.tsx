"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";

export const inputCls =
  "w-full rounded-2xl border border-line-strong bg-page px-4 py-3.5 text-[0.95rem] text-heading placeholder:text-muted/70 transition-colors duration-300 focus:border-brand focus:outline-none focus:ring-4 focus:ring-[rgb(216_27_125/0.15)]";

export function Field({
  label,
  id,
  error,
  hint,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-heading">
          {label}
        </label>
        {hint}
      </div>
      {children}
      {error && (
        <p className="mt-1.5 text-xs font-semibold text-brand-ink" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={show ? "text" : "password"} className={`${inputCls} pr-12`} />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-tint hover:text-heading"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.63h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.57-5.17 3.57-8.8Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3.01c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.95H1.27v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.59 1.8l3.44-3.44A11.5 11.5 0 0 0 12 0 12 12 0 0 0 1.27 6.61l4 3.1C6.22 6.88 8.87 4.77 12 4.77Z" />
    </svg>
  );
}

export function SocialButtons({ onClick }: { onClick: () => void }) {
  const cls =
    "flex flex-1 items-center justify-center gap-2.5 rounded-full border border-line-strong bg-card px-4 py-3 text-sm font-semibold text-heading transition-colors duration-300 hover:border-heading hover:bg-tint";
  return (
    <>
      <div className="my-7 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        or continue with
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onClick} className={cls}>
          <GoogleMark /> Google
        </button>
        <button type="button" onClick={onClick} className={cls}>
          <span className="text-[#0A66C2]">
            <SocialIcon name="linkedin" className="h-[18px] w-[18px]" />
          </span>
          LinkedIn
        </button>
      </div>
    </>
  );
}

export function ComingSoon({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="mt-6 rounded-2xl border border-gold/40 bg-sun p-4 text-sm leading-relaxed text-body" role="status">
      <p className="font-bold text-heading">Member accounts are opening soon.</p>
      <p className="mt-1 text-muted">
        We are putting the finishing touches on our member space. In the meantime, you can{" "}
        <a href="/join" className="font-semibold text-brand-ink underline underline-offset-4 hover:text-heading">
          apply to join the network
        </a>{" "}
        and we will be in touch.
      </p>
    </div>
  );
}
