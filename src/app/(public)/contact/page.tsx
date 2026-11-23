import type { Metadata } from "next";
import { FileText, Link2, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { ToastMessage } from "@/components/ui/toast-message";
import { kicker, textLink } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send WaningDay a correction, suggest a source, propose a contribution or ask about our work.",
};

/*
 * Switch to true only after message delivery and privacy handling have been tested. While
 * false, the page shows the non-interactive notice from the handover: no form, no response
 * promises and no unconfirmed email address or postal address.
 */
const CONTACT_FORM_ENABLED = false;

const GUIDANCE = [
  {
    icon: Link2,
    label: "Corrections",
    value: "Include the page link, the statement you dispute and the evidence supporting your correction.",
  },
  {
    icon: ShieldAlert,
    label: "Keep it safe",
    value: "Please do not send identity documents, passwords or confidential material through this form.",
  },
  {
    icon: FileText,
    label: "Topics",
    value: "General enquiry, Correction, Research source, Contribution, Rights or permissions, Privacy.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <header className="flex max-w-3xl flex-col gap-4">
        <p className={kicker}>Contact</p>
        <h1 className="font-serif text-5xl leading-tight font-bold text-ink lg:text-6xl">Contact WaningDay</h1>
        <p className="text-lg leading-8 text-muted">
          Send a correction, suggest a source, propose a contribution or ask about our work. For
          corrections, include the page link and supporting evidence. Please do not send identity
          documents, passwords or confidential material through this form.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <section aria-label="Contact form" className="relative lg:col-span-7">
          {CONTACT_FORM_ENABLED ? (
            <ContactForm />
          ) : (
            <ToastMessage tone="warning" title="Contact service">
              Our contact service is being prepared.
            </ToastMessage>
          )}
        </section>

        <aside
          aria-labelledby="contact-info-heading"
          className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-8 lg:col-span-5"
        >
          <h2 id="contact-info-heading" className="font-serif text-2xl font-semibold text-ink">
            Before you write
          </h2>
          <dl className="flex flex-col gap-5 text-sm">
            {GUIDANCE.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <dt className="font-semibold text-ink">{label}</dt>
                  <dd className="text-muted">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="text-sm text-muted">
            Read how we handle{" "}
            <Link href="/policies/corrections" className={textLink}>
              corrections
            </Link>{" "}
            and our proposed{" "}
            <Link href="/policies/editorial" className={textLink}>
              editorial standards
            </Link>
            .
          </p>
        </aside>
      </div>
    </div>
  );
}
