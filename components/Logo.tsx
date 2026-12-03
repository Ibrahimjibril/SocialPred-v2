import Link from "next/link";

export function Logo({ size = "md", className = "" }: { size?: "sm" | "md"; className?: string }) {
  const icon = size === "sm" ? 28 : 34;
  return (
    <Link href="/" aria-label="SocialPred home" className={`inline-flex items-center gap-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-icon.svg" alt="" width={icon} height={icon} />
      <span className={`font-display font-semibold tracking-tight ${size === "sm" ? "text-lg" : "text-xl"}`}>
        <span className="text-white">Social</span>
        <span className="text-gold">Pred</span>
      </span>
    </Link>
  );
}
