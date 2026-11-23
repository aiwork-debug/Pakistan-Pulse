"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { clsx } from "clsx";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ToastMessage } from "@/components/ui/toast-message";
import { buttonPrimary, inputBase } from "@/lib/ui";

/*
 * Fields, topics and messages from the WaningDay handover (section 08). Enable this form on the
 * contact page only after message delivery and privacy handling have been tested. Until a
 * delivery backend exists, a genuine submission reports the failure message: success is shown
 * only after real delivery.
 */
const TOPICS = [
  "General enquiry",
  "Correction",
  "Research source",
  "Contribution",
  "Rights or permissions",
  "Privacy",
] as const;

const MESSAGE_MAX = 2000;

const contactSchema = z.object({
  name: z.string().trim().max(80, "Name must be 80 characters or fewer."),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address.")]),
  link: z.union([z.literal(""), z.string().trim().url("Enter a full web address, starting with https://.")]),
  topic: z.enum(TOPICS, { errorMap: () => ({ message: "Choose a topic." }) }),
  message: z
    .string()
    .trim()
    .min(20, "Message must be at least 20 characters.")
    .max(MESSAGE_MAX, `Message must be ${MESSAGE_MAX} characters or fewer.`),
  website: z.string(),
});

type ContactValues = z.infer<typeof contactSchema>;

const DEFAULT_VALUES: ContactValues = {
  name: "",
  email: "",
  link: "",
  topic: "General enquiry",
  message: "",
  website: "",
};

type Outcome = "sent" | "failed" | null;

function describedBy(...ids: Array<string | false | undefined>) {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="border-l-2 border-ink pl-2 text-sm text-ink">
      {message}
    </p>
  ) : null;
}

export function ContactForm() {
  const [outcome, setOutcome] = useState<Outcome>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_VALUES,
  });

  const messageLength = watch("message")?.length ?? 0;
  const control = (invalid: boolean) => clsx(inputBase, invalid ? "border-ink" : "border-border");

  async function onSubmit(values: ContactValues) {
    setOutcome(null);
    // Honeypot filled: almost certainly a bot. Report success and send nothing.
    if (values.website) {
      reset(DEFAULT_VALUES);
      setOutcome("sent");
      return;
    }
    // No delivery backend yet, so nothing is stored or sent. Report the failure honestly
    // instead of a success that did not happen. Replace this with the real delivery call.
    setOutcome("failed");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex flex-col gap-6">
      {outcome === "sent" ? (
        <ToastMessage tone="success" role="status" title="Message received">
          Your message has been received. If you requested a reply, we will respond where appropriate.
        </ToastMessage>
      ) : null}
      {outcome === "failed" ? (
        <ToastMessage tone="error" role="alert" title="Message not sent">
          Your message could not be sent. Please try again later.
        </ToastMessage>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-sm font-semibold text-ink">
            Name (optional)
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy(errors.name && "contact-name-error")}
            className={clsx(control(Boolean(errors.name)), "h-11")}
            {...register("name")}
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-sm font-semibold text-ink">
            Email (required if you would like a reply)
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy(errors.email && "contact-email-error")}
            className={clsx(control(Boolean(errors.email)), "h-11")}
            {...register("email")}
          />
          <FieldError id="contact-email-error" message={errors.email?.message} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-link" className="text-sm font-semibold text-ink">
          Page or source link (optional)
        </label>
        <input
          id="contact-link"
          type="url"
          inputMode="url"
          aria-invalid={errors.link ? true : undefined}
          aria-describedby={describedBy(errors.link && "contact-link-error")}
          className={clsx(control(Boolean(errors.link)), "h-11")}
          {...register("link")}
        />
        <FieldError id="contact-link-error" message={errors.link?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-topic" className="text-sm font-semibold text-ink">
          Topic
        </label>
        <select
          id="contact-topic"
          aria-invalid={errors.topic ? true : undefined}
          aria-describedby={describedBy(errors.topic && "contact-topic-error")}
          className={clsx(control(Boolean(errors.topic)), "h-11")}
          {...register("topic")}
        >
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
        <FieldError id="contact-topic-error" message={errors.topic?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={7}
          maxLength={MESSAGE_MAX}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("contact-message-count", errors.message && "contact-message-error")}
          className={clsx(control(Boolean(errors.message)), "py-3 leading-7")}
          {...register("message")}
        />
        <div className="flex items-start justify-between gap-4">
          <FieldError id="contact-message-error" message={errors.message?.message} />
          <p id="contact-message-count" className="ml-auto shrink-0 text-sm text-muted">
            {messageLength} / {MESSAGE_MAX} characters
          </p>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech. Bots that fill it are silently ignored. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          {...register("website")}
        />
      </div>

      <button type="submit" disabled={isSubmitting} className={clsx(buttonPrimary, "w-full sm:w-fit")}>
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
