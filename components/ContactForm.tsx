"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/data/content";
import { personalInfo } from "@/data/personal";

type Copy = Content["contact"];
type Status = "idle" | "sending" | "sent" | keyof Copy["errors"];

const errorFor: Record<number, keyof Copy["errors"]> = { 400: "invalid", 403: "blocked", 429: "limit" };

export default function ContactForm({ t }: { t: Copy }) {
  const [status, setStatus] = useState<Status>("idle");
  const sentRef = useRef<HTMLHeadingElement>(null);

  // The form unmounts on success, so move focus to the confirmation.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    setStatus("sending");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      setStatus(res.ok ? "sent" : (errorFor[res.status] ?? "failed"));
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex min-h-80 flex-col items-start justify-center">
        <h3 ref={sentRef} tabIndex={-1} className="text-3xl outline-none">{t.sentTitle}</h3>
        <p className="mt-3 text-lg text-muted">{t.sentBody}</p>
        <button type="button" className="btn btn-quiet mt-8" onClick={() => setStatus("idle")}>{t.again}</button>
      </div>
    );
  }

  const error = status !== "idle" && status !== "sending" ? status : null;

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block font-semibold">
          {t.name}
          <input name="name" required maxLength={100} autoComplete="name" className="field mt-2 font-normal" />
        </label>
        <label className="block font-semibold">
          {t.email}
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="field mt-2 font-normal" />
        </label>
      </div>
      <label className="block font-semibold">
        {t.message}
        <textarea name="message" required maxLength={5000} rows={7} className="field mt-2 resize-y font-normal" />
      </label>
      <div role="alert">
        {error && (
          <p className="text-alert">
            {t.errors[error]}{" "}
            {(error === "failed" || error === "blocked") && (
              <a className="underline underline-offset-4" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
            )}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
    </form>
  );
}
