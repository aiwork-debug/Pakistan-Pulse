import { clsx } from "clsx";
import Link from "next/link";
import { focusRing } from "@/lib/ui";

type BrandMarkProps = {
  size?: "sm" | "md";
  href?: string;
  className?: string;
};

/**
 * WaningDay logo: the approved sunset icon (public/brand, from the "WaningDay Logo" pack) next
 * to the wordmark as live text, so it stays sharp and readable at header size.
 */
export function BrandMark({ size = "md", href = "/", className }: BrandMarkProps) {
  return (
    <Link
      href={href}
      aria-label="WaningDay home"
      className={clsx("group inline-flex items-center gap-2.5 rounded-md", focusRing, className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/waningday-studio-icon.svg"
        alt=""
        width={size === "sm" ? 28 : 36}
        height={size === "sm" ? 28 : 36}
        className="shrink-0"
      />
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
