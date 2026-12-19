
'use client';

import {
  Bell,
  ChevronRight,
  Menu,
  Search,
} from 'lucide-react';

type TopbarProps = {
  active: string;
  patientName?: string;
  query: string;
  onQueryChange: (value: string) => void;
  onMenuOpen: () => void;
};

export default function Topbar({
  active,
  patientName,
  query,
  onQueryChange,
  onMenuOpen,
}: TopbarProps) {
  return (
    <header
      className="
        sticky top-0 z-30 flex h-17.5 items-center
        justify-between gap-4 border-b border-white/8
        bg-[#0d1a27]/80 px-3.75 backdrop-blur-[18px]
        sm:px-5.5 md:px-9
      "
    >
      {/* Mobile menu */}
      <button
        type="button"
        onClick={onMenuOpen}
        aria-label="Open menu"
        className="grid shrink-0 place-items-center rounded-lg p-2 text-[#b7c9d0] transition hover:bg-white/5 md:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="flex min-w-0 items-center gap-2.5 text-[11px] text-[#78909b]">
        <span className="hidden sm:inline">Workspace</span>

        <ChevronRight size={14} className="hidden shrink-0 sm:block" />

        <strong className="truncate font-semibold text-[#d7e5e8]">
          {patientName || active}
        </strong>
      </div>

      {/* Actions */}
      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4.25">
        {/* Search */}
        <div
          className="
            flex h-9.25 w-9.25 items-center gap-2.25
            rounded-[11px] border border-transparent
            bg-transparent px-2.75 text-[#79939e]
            transition-all duration-200
            focus-within:w-45 focus-within:border-white/12
            focus-within:bg-[#061019]/40
            sm:w-61.25 sm:border-white/12
            sm:bg-[#061019]/35
            sm:shadow-[inset_4px_4px_10px_rgba(0,0,0,0.22)]
          "
        >
          <Search size={16} className="shrink-0" />

          <input
            id="patient-search"
            name="patientSearch"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search patients..."
            aria-label="Search patients"
            className="
              w-full min-w-0 bg-transparent text-[10px]
              text-text outline-none
              placeholder:text-[#6f8792]
              max-sm:hidden
              focus:max-sm:block
            "
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="
            relative grid place-items-center rounded-[10px]
            border border-white/12 bg-[#1b2e3d]/70
            p-2 text-[#a2b6bf]
            shadow-[10px_10px_24px_rgba(0,0,0,0.28)]
            transition hover:bg-[#1b3041]
          "
        >
          <Bell size={18} />
          <span className="absolute right-1.25 top-1.25 h-1.5 w-1.5 rounded-full bg-[#f0a66d] shadow-[0_0_8px_#f0a66d]" />
        </button>

        {/* User avatar */}
        <div className="grid h-8.25 w-8.25 shrink-0 place-items-center rounded-full border border-[#65d9cc]/16 bg-linear-to-br from-[#244653] to-[#142a37] text-[10px] font-bold text-teal">
          DR
        </div>
      </div>
    </header>
  );
}
