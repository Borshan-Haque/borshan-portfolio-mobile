import React from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { CONTACT_SECTION_DATA, SocialChannelItem } from "@/data/contact";
import { PaperclipSvg } from "@/components/about/DossierIllustrations";

function PlatformIcon({ id }: { id: SocialChannelItem["id"] }) {
  if (id === "github") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.58 7.19 9.97.52.1.71-.23.71-.5v-1.78c-2.92.64-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.61 2.46 1.15 3.06.88.09-.68.37-1.15.67-1.41-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08A10.1 10.1 0 0 1 12 6.8c.89 0 1.79.12 2.63.36 2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .27.19.6.72.5A10.5 10.5 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
      </svg>
    );
  }

  if (id === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM2.8 9.9h4.36V21H2.8V9.9Zm7.1 0h4.18v1.52h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.21 2.9 5.21 6.66V21h-4.36v-4.58c0-1.09-.02-2.5-1.52-2.5-1.52 0-1.76 1.19-1.76 2.42V21H9.9V9.9Z" />
      </svg>
    );
  }

  if (id === "youtube") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
      </svg>
    );
  }

  return <Mail aria-hidden="true" className="w-4 h-4" />;
}

export function ContactChannels() {
  const { socialHeading, channels, openTo, cv } = CONTACT_SECTION_DATA;

  return (
    <div className="space-y-6">
      {/* OTHER WAYS TO REACH ME — Physical Archival Contact Slips */}
      <section aria-labelledby="other-ways-heading" className="relative">
        <p
          id="other-ways-heading"
          className="font-mono text-[9.5px] font-semibold tracking-[0.18em] text-[#C3A578] mb-2.5"
        >
          {socialHeading}
        </p>

        <div className="space-y-3">
          {channels.map((channel) => (
            <div
              key={channel.id}
              style={{ transform: `rotate(${channel.rotateDeg}deg)` }}
              className="relative"
            >
              {/* Subtle stepped backing slip */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[3px] rotate-[0.8deg] rounded-[2px] bg-[#b5976b] border border-[#251910]/40"
              />

              <a
                href={channel.href}
                {...(channel.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                style={{ touchAction: "manipulation" }}
                className="relative z-10 w-full min-h-[52px] rounded-[2px] contact-paper-ivory border border-[#251910]/55 px-3.5 py-2.5 shadow-[0_8px_18px_rgba(0,0,0,0.55)] flex items-center justify-between gap-3 active:translate-y-[1px] active:scale-[0.99] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 shrink-0 rounded-[2px] bg-[#16100b] border border-[#A88A57]/40 text-[#E9DCC2] flex items-center justify-center shadow-sm">
                    <PlatformIcon id={channel.id} />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] font-bold tracking-[0.14em] text-[#9e191f]">
                      {channel.platform}
                    </span>
                    <span className="block font-mono text-[11px] font-medium text-[#100D0A] truncate">
                      {channel.handle}
                    </span>
                  </div>
                </div>

                <ArrowUpRight className="w-4 h-4 shrink-0 text-[#251910]/75" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CURRENTLY OPEN TO — Taped Compact Note */}
      <section aria-labelledby="currently-open-heading" className="relative pt-1">
        <div className="relative rotate-[-0.7deg] rounded-[2px] manila-surface border border-[#251910]/55 px-4 pt-4 pb-3.5 shadow-[0_12px_24px_rgba(0,0,0,0.62)]">
          {/* Masking tape piece centered at top */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-[#e6d5b2]/85 border border-[#251910]/20 shadow-sm rotate-1"
          />

          <div className="flex items-center justify-between gap-2 border-b border-[#251910]/18 pb-2">
            <h3
              id="currently-open-heading"
              className="font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#100D0A]"
            >
              {openTo.heading}
            </h3>
            <span className="inline-flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.12em] text-[#1e4f31]">
              <span className="w-2 h-2 rounded-full bg-[#2a7b47]" />
              AVAILABLE
            </span>
          </div>

          <ul className="mt-2.5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-x-3 gap-y-1.5">
            {openTo.items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 font-serif text-[12.5px] leading-snug text-[#100D0A]"
              >
                <Check
                  aria-hidden="true"
                  className="w-3.5 h-3.5 shrink-0 text-[#9e191f]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REQUEST CV — Clipped Archival Record Slip */}
      <div className="relative rotate-[0.8deg]">
        <PaperclipSvg className="pointer-events-none absolute -top-3.5 right-4 z-20 w-4 h-9 rotate-6" />

        <a
          href={cv.href}
          style={{ touchAction: "manipulation" }}
          className="relative z-10 w-full min-h-[48px] rounded-[2px] contact-paper-ivory border border-[#251910]/55 px-4 py-3 shadow-[0_10px_22px_rgba(0,0,0,0.58)] flex items-center justify-between gap-3 active:translate-y-[1px] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23]"
        >
          <div>
            <span className="block font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#100D0A]">
              {cv.label} →
            </span>
            <span className="block font-mono text-[8.5px] tracking-[0.08em] text-[#251910]/70">
              {cv.helperNote}
            </span>
          </div>

          <span className="font-mono text-[8.5px] font-semibold tracking-[0.12em] bg-[#100D0A] text-[#E9DCC2] px-2 py-1 rounded-[2px] shrink-0">
            EMAIL
          </span>
        </a>
      </div>
    </div>
  );
}
