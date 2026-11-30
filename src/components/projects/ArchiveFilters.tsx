"use client";

import React from "react";
import {
  ARCHIVE_FILTERS,
  ArchiveFilterId,
  getFilterCount,
} from "@/data/projects";

interface ArchiveFiltersProps {
  activeFilter: ArchiveFilterId;
  onSelectFilter: (filter: ArchiveFilterId) => void;
}

export function ArchiveFilters({
  activeFilter,
  onSelectFilter,
}: ArchiveFiltersProps) {
  return (
    <div className="mx-auto max-w-[448px] px-3">
      <div
        role="tablist"
        aria-label="Filter project records by category"
        className="flex flex-wrap items-center justify-start gap-1"
      >
        {ARCHIVE_FILTERS.map((filter) => {
          const count = getFilterCount(filter);
          const isActive = activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectFilter(filter)}
              style={{ touchAction: "manipulation" }}
              className="min-h-[44px] py-0.5 inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B51D23] rounded-[2px]"
            >
              <span
                className={`px-2 py-1 rounded-[2px] border font-mono text-[8.5px] tracking-[0.08em] inline-flex items-center gap-1 transition-colors ${
                  isActive
                    ? "bg-[#9e191f] border-[#e05b60]/55 text-[#E9DCC2] font-semibold shadow-sm"
                    : "bg-[#1a110b]/90 border-[#A88A57]/28 text-[#E9DCC2]/78 hover:border-[#C3A578]/55"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`text-[8px] px-1 rounded-[1px] ${
                    isActive
                      ? "bg-[#100D0A]/35 text-[#E9DCC2]"
                      : "bg-[#A88A57]/15 text-[#C3A578]"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
