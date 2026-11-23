import { clsx } from "clsx";
import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";
import { focusRing, underlineGrow } from "@/lib/ui";

/*
 * Footer public copy from the WaningDay handover (section 03). Only working links are
 * published. The column is not called "Company" until the operating identity is settled,
 * and no newsletter block is shown until subscriptions, consent records, unsubscribe and
 * delivery work.
 */

const EXPLORE_LINKS = [
  { href: "/news", label: "Analysis & Records" },
  { href: "/videos", label: "Watch" },
  { href: "/categories", label: "Topics" },
  { href: "/admins", label: "Profiles" },
  { href: "/elections", label: "US Elections" },
];

const ABOUT_LINKS = [
  { href: "/about", label: "Our purpose" },
  { href: "/policies/editorial", label: "Editorial standards" },
  { href: "/policies/corrections", label: "Corrections" },
  { href: "/contact", label: "Contact" },
];

const SITE_LINKS = [
  { href: "/policies/privacy", label: "Privacy" },
  { href: "/policies/terms", label: "Terms of use" },
  { href: "/policies/cookies", label: "Cookies & choices" },
  { href: "/policies/accessibility", label: "Accessibility" },
];

const linkClass = clsx("rounded-sm text-sm text-muted hover:text-primary", underlineGrow, focusRing);

function LinkColumn({ id, title, links }: { id: string; title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="text-sm font-semibold text-ink">
        {title}
      </h2>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="border-t border-border bg-paper py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <BrandMark size="sm" />
            <p className="text-sm font-semibold text-ink">Evidence. Context. Perspective.</p>
            <p className="max-w-sm text-sm leading-6 text-muted">
              WaningDay explores history, public affairs and the ideas that shape societies through
              evidence-led analysis, documentary storytelling and accessible records.
            </p>
          </div>

          <LinkColumn id="footer-explore" title="Explore" links={EXPLORE_LINKS} />
          <LinkColumn id="footer-about" title="About WaningDay" links={ABOUT_LINKS} />
          <LinkColumn id="footer-site" title="Site information" links={SITE_LINKS} />
        </div>

        <div className="mt-12 border-t border-border pt-8 text-sm text-muted">
          <p>
            © {year} WaningDay. Original content and third-party materials are subject to their
            respective rights and licences.
          </p>
        </div>
      </div>
    </footer>
  );
}
