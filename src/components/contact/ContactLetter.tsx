"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Mail, RotateCcw, Send } from "lucide-react";
import {
  CONTACT_PURPOSES,
  CONTACT_SECTION_DATA,
  ContactPurpose,
} from "@/data/contact";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactLetterProps {
  reducedMotion: boolean;
  onFoldClose: () => void;
  onBackendDispatched: () => void;
}

export function ContactLetter({
  reducedMotion,
  onFoldClose,
  onBackendDispatched,
}: ContactLetterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState<ContactPurpose>(CONTACT_PURPOSES[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [backendConfigured, setBackendConfigured] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mailtoNotice, setMailtoNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/contact")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (active && data && typeof data.configured === "boolean") {
          setBackendConfigured(data.configured);
        }
      })
      .catch(() => {
        // Silently stay in mailto fallback mode if probe fails
      });
    return () => {
      active = false;
    };
  }, []);

  const validateFields = (): string | null => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      return "Please enter a valid email address.";
    }
    if (!CONTACT_PURPOSES.includes(purpose)) {
      return "Please select a purpose for your inquiry.";
    }
    if (trimmedMsg.length < 10) {
      return "Please write a brief message (at least 10 characters).";
    }
    if (trimmedMsg.length > 3000) {
      return "Message is too long (maximum 3000 characters).";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);
    setMailtoNotice(null);

    const validationError = validateFields();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    // Fallback path when no server email provider is configured
    if (!backendConfigured) {
      const subject = encodeURIComponent(
        `[Case File #001] ${purpose} — from ${name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\nPurpose: ${purpose}\n\n${message.trim()}`
      );
      const mailtoHref = `mailto:${CONTACT_SECTION_DATA.email}?subject=${subject}&body=${body}`;
      window.location.href = mailtoHref;
      setMailtoNotice(
        `Your default email app has been prompted to message ${CONTACT_SECTION_DATA.email}. Send from your email client to complete delivery.`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          purpose,
          message: message.trim(),
          website: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        if (payload.configured === false) {
          setBackendConfigured(false);
        }
        setErrorMessage(
          payload.error ||
            "Unable to send message right now. Please try email directly."
        );
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      onBackendDispatched();
    } catch {
      setErrorMessage(
        "Network error while sending message. Your draft has been preserved."
      );
      setIsSubmitting(false);
    }
  };

  const { letter } = CONTACT_SECTION_DATA;

  return (
    <div
      id="contact-letter-document"
      className={`relative z-20 ${reducedMotion ? "" : "contact-letter-settle"}`}
    >
      {/* Manila Folder Jacket + Folder Tab + Top Binder Clip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 left-3 w-28 h-4 rounded-t-[3px] manila-surface border border-b-0 border-[#251910]/50 flex items-center justify-center"
      >
        <span className="font-mono text-[7px] font-bold tracking-[0.14em] text-[#251910]/75">
          CONTACT FILE
        </span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 translate-x-[4px] translate-y-[4px] rotate-[0.9deg] rounded-[3px] manila-surface border border-[#251910]/55 shadow-[0_20px_40px_rgba(0,0,0,0.78)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-[3px] translate-y-[2px] -rotate-[0.7deg] rounded-[2px] bg-[#cbb289] border border-[#251910]/40"
      />

      {/* Top Metal Binder Clip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
      >
        <span className="w-5 h-3 border-2 border-[#b9b2a4] rounded-t-full -mb-0.5" />
        <span className="w-8 h-3 bg-[#1d1916] border border-[#4a4138] rounded-[1px] shadow-md" />
      </div>

      {/* Main Ivory Correspondence Sheet */}
      <div className="relative z-10 rounded-[2px] contact-paper-ivory border border-[#251910]/60 shadow-[0_20px_42px_rgba(0,0,0,0.72)] px-4 pt-5 pb-4 min-[390px]:px-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 film-grain opacity-30"
        />

        {/* Correspondence Header + Ref Code + Fold Action */}
        <div className="relative z-10 flex items-start justify-between gap-2 border-b border-[#251910]/20 pb-2.5">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#B51D23] border border-[#B51D23]/75 px-1.5 py-[1px] -rotate-2">
                {letter.classification}
              </span>
              <span className="font-mono text-[8.5px] tracking-[0.12em] text-[#251910]/70">
                {letter.refCode}
              </span>
            </div>
            <h3 className="mt-1.5 font-serif text-[1.25rem] min-[390px]:text-[1.38rem] font-bold leading-tight text-[#100D0A]">
              {letter.title}
            </h3>
            <p className="mt-0.5 font-serif italic text-[12.5px] text-[#251910]/80">
              {letter.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onFoldClose}
            aria-label="Fold letter back into envelope"
            style={{ touchAction: "manipulation" }}
            className="shrink-0 min-h-[44px] -mt-1 -mr-1 px-2 py-1.5 inline-flex items-center gap-1 border border-[#251910]/35 bg-[#e6d7ba] hover:bg-[#d8c39e] text-[#100D0A] font-mono text-[8.5px] font-semibold tracking-[0.1em] rounded-[2px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
          >
            <RotateCcw className="w-3 h-3 text-[#B51D23]" />
            <span>SEAL</span>
          </button>
        </div>

        {/* Vertical Mobile-First Form (>= 16px input font size, >= 44px targets) */}
        <form onSubmit={handleSubmit} noValidate className="relative z-10 mt-3.5 space-y-3">
          {/* Hidden spam honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website-trap">Website</label>
            <input
              id="contact-website-trap"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#251910] mb-1"
            >
              YOUR NAME <span className="text-[#B51D23]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[44px] rounded-[2px] border border-[#251910]/40 bg-[#f6eedb]/90 px-3 py-2 font-sans text-[16px] text-[#100D0A] placeholder:text-[#251910]/45 focus:outline-none focus:border-[#B51D23] focus:ring-1 focus:ring-[#B51D23]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#251910] mb-1"
            >
              EMAIL ADDRESS <span className="text-[#B51D23]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[44px] rounded-[2px] border border-[#251910]/40 bg-[#f6eedb]/90 px-3 py-2 font-sans text-[16px] text-[#100D0A] placeholder:text-[#251910]/45 focus:outline-none focus:border-[#B51D23] focus:ring-1 focus:ring-[#B51D23]"
            />
          </div>

          <div>
            <label
              htmlFor="contact-purpose"
              className="block font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#251910] mb-1"
            >
              SELECT PURPOSE <span className="text-[#B51D23]">*</span>
            </label>
            <select
              id="contact-purpose"
              name="purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value as ContactPurpose)}
              className="w-full min-h-[44px] rounded-[2px] border border-[#251910]/40 bg-[#f6eedb]/90 px-3 py-2 font-sans text-[16px] text-[#100D0A] focus:outline-none focus:border-[#B51D23] focus:ring-1 focus:ring-[#B51D23]"
            >
              {CONTACT_PURPOSES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#251910] mb-1"
            >
              YOUR MESSAGE <span className="text-[#B51D23]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              placeholder="Tell me about your idea, project or opportunity..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full min-h-[112px] rounded-[2px] border border-[#251910]/40 bg-[#f6eedb]/90 px-3 py-2.5 font-sans text-[16px] leading-relaxed text-[#100D0A] placeholder:text-[#251910]/45 focus:outline-none focus:border-[#B51D23] focus:ring-1 focus:ring-[#B51D23]"
            />
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-[2px] border-l-2 border-[#B51D23] bg-[#f8e4e4] px-3 py-2 font-mono text-[10.5px] leading-snug text-[#7c1115]"
            >
              {errorMessage}
            </div>
          )}

          {mailtoNotice && (
            <div
              role="status"
              className="rounded-[2px] border-l-2 border-[#A88A57] bg-[#efe5d0] px-3 py-2 font-mono text-[10px] leading-snug text-[#251910]"
            >
              {mailtoNotice}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{ touchAction: "manipulation" }}
            className="w-full min-h-[48px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#9e191f] hover:bg-[#821318] disabled:opacity-65 text-[#E9DCC2] font-mono text-[11px] font-semibold tracking-[0.14em] shadow-[0_6px_14px_rgba(37,25,16,0.3)] active:translate-y-[1px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
          >
            {backendConfigured ? (
              <>
                <Send className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isSubmitting ? "DISPATCHING..." : "SEND MESSAGE →"}
                </span>
              </>
            ) : (
              <>
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>OPEN EMAIL APP →</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
