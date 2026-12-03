"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";

export function NavLinks({ variant }: { variant: "side" | "bottom" }) {
  const path = usePathname();
  return (
    <>
      {NAV.map((n) => {
        const on = n.href === "/" ? path === "/" : path.startsWith(n.href);
        const base = variant === "side"
          ? "block rounded-lg px-3 py-2 text-sm transition-colors "
          : "flex-1 py-3 text-center text-xs transition-colors ";
        const state = on
          ? variant === "side" ? "bg-raised text-gold-bright" : "text-gold-bright"
          : "text-muted hover:text-ink";
        return <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className={base + state}>{n.label}</Link>;
      })}
    </>
  );
}
