/** Section label in the reference style: bold caps with gold lines either side. */
export default function Kicker({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const text = tone === "dark" ? "text-gold" : "text-heading";
  return (
    <p className={`inline-flex items-center gap-4 text-[0.8rem] font-extrabold uppercase tracking-[0.24em] ${text} ${className}`}>
      <span className="h-[2px] w-10 rounded-full bg-gold sm:w-14" aria-hidden="true" />
      {children}
      <span className="h-[2px] w-10 rounded-full bg-gold sm:w-14" aria-hidden="true" />
    </p>
  );
}
