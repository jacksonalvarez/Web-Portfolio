"use client";

import { FormEvent, useState } from "react";
import { sendContactEmail } from "@/lib/emailjs";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      await sendContactEmail({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        message: String(data.get("message") ?? ""),
      });
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send message.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block text-base font-semibold text-[#111318]"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          className="mt-2 w-full border border-[#8b8478] bg-white px-3 py-3 text-base text-[#111318] outline-none transition-colors focus:border-[#111318]"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-base font-semibold text-[#111318]"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-2 w-full border border-[#8b8478] bg-white px-3 py-3 text-base text-[#111318] outline-none transition-colors focus:border-[#111318]"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-base font-semibold text-[#111318]"
        >
          What are we solving?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full resize-y border border-[#8b8478] bg-white px-3 py-3 text-base text-[#111318] outline-none transition-colors focus:border-[#111318]"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-[#111318] px-6 py-3 text-sm font-semibold text-[#f3f0e8] transition-colors hover:bg-[#2a2e36] disabled:cursor-wait disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <p role="status" className="border-l border-[#111318] pl-4 text-sm text-[#111318]">
          Transmission received. Nothing was stored on this site.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="border-l border-[#9b2c1a] pl-4 text-sm text-[#9b2c1a]">
          {error}
        </p>
      )}
    </form>
  );
}
