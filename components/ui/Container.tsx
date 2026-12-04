import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}) {
  const max = size === "narrow" ? "max-w-4xl" : size === "wide" ? "max-w-[1400px]" : "max-w-[1280px]";
  return <div className={`mx-auto w-full ${max} px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}
