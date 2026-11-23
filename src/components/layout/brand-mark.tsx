import { clsx } from "clsx";
import Link from "next/link";
import { focusRing } from "@/lib/ui";

type BrandMarkProps = {
  size?: "sm" | "md";
  href?: string;
  className?: string;
};

/**
 * WaningDay wordmark. The earlier "P" square logo was removed with the Pulse name; a simple
 * wordmark is used until an approved WaningDay mark exists.
 */
export function BrandMark({ size = "md", href = "/", className }: BrandMarkProps) {
  return (
    <Link
      href={href}
      aria-label="WaningDay home"
      className={clsx("group inline-flex items-center gap-2.5 rounded-md", focusRing, className)}
    >
      <span
        className={clsx(
          "font-serif font-bold tracking-tight text-ink",
          size === "sm" ? "text-lg" : "text-2xl",
        )}
      >
        WaningDay
      </span>
    </Link>
  );
}
