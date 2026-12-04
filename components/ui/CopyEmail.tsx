"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/content/site";

export default function CopyEmail({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = site.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  const cls =
    tone === "dark"
      ? "border-white/25 bg-white/10 text-white hover:bg-white hover:text-plum"
      : "border-line-strong bg-card text-heading hover:border-heading hover:bg-heading hover:text-page";

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-md transition-all duration-500 ${cls} ${className}`}
      aria-live="polite"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "Email copied" : "Copy email"}
    </button>
  );
}
