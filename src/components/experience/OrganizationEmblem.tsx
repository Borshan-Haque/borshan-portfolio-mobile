import React from "react";

interface OrganizationEmblemProps {
  organization: string;
  fallbackCode: string;
  isNexloomBrand?: boolean;
  size?: "sm" | "md";
}

/**
 * Displays the authentic Nexloom brand mark or an honest archival typographic
 * seal fallback when an organization logo image is not present in assets.
 */
export function OrganizationEmblem({
  organization,
  fallbackCode,
  isNexloomBrand = false,
  size = "sm",
}: OrganizationEmblemProps) {
  const dim =
    size === "sm"
      ? "w-[42px] h-[42px] min-[390px]:w-[46px] min-[390px]:h-[46px]"
      : "w-12 h-12";

  if (isNexloomBrand) {
    return (
      <div
        aria-label={`${organization} monogram`}
        className={`shrink-0 ${dim} rounded-[3px] bg-[#14100d] border border-[#251910]/65 shadow-[0_3px_8px_rgba(0,0,0,0.35)] flex items-center justify-center`}
      >
        <div className="flex items-center gap-[3px]">
          <span className="inline-block w-[4px] h-4 bg-[#B51D23] -skew-x-12" />
          <span className="inline-block w-[2.5px] h-4 bg-[#E9DCC2] -skew-x-12" />
          <span className="inline-block w-[2.5px] h-3.5 bg-[#C3A578]/85 -skew-x-12" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${organization} archival mark`}
      className={`shrink-0 ${dim} rounded-[3px] bg-[#f4ebd6] border border-[#251910]/45 shadow-[inset_0_0_0_1px_rgba(168,138,87,0.35),0_2px_6px_rgba(16,10,6,0.18)] flex flex-col items-center justify-center px-1`}
    >
      <span className="font-mono text-[6px] tracking-[0.14em] text-[#251910]/55 leading-none">
        ORG
      </span>
      <span
        className={`mt-0.5 font-serif font-bold tracking-[0.06em] leading-none text-[#100D0A] ${
          fallbackCode.length > 2 ? "text-[11px]" : "text-[14px]"
        }`}
      >
        {fallbackCode}
      </span>
    </div>
  );
}
