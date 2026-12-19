'use client';

import {
  Activity,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Dna,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Microscope,
  Settings,
  Users,
  X,
} from 'lucide-react';

type SidebarProps = {
  active: string;
  menuOpen: boolean;
  onNavigate: (label: string) => void;
  onClose: () => void;
};

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Patients', icon: Users },
  { label: 'Digital Twin', icon: Activity },
  { label: 'Clinical Records', icon: ClipboardList },
  { label: 'Imaging & Pathology', icon: Microscope },
  { label: 'Biomarkers', icon: Dna },
  { label: 'AI Predictions', icon: FlaskConical },
];

export default function Sidebar({
  active,
  menuOpen,
  onNavigate,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen min-h-screen w-62 shrink-0 flex-col
          border-r border-white/8
          bg-[#0d1a27]/95 px-4.25 pb-4.5 pt-6.25
          shadow-[10px_0_30px_rgba(0,0,0,0.35)]
          backdrop-blur-[22px]
          transition-transform duration-200
          md:sticky md:top-0 md:z-20 md:translate-x-0
          md:bg-[#0d1a27]/80 md:shadow-none
          ${menuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Brand */}
        <div className="mb-7.75 flex items-center gap-2.75 px-2">
          <div
            className="
              grid h-9.75 w-9.75 shrink-0 place-items-center
              rounded-[13px] border border-[#65d9cc]/20
              bg-linear-to-br from-[#1b3b56] to-[#142d45]
              text-teal
              shadow-[10px_10px_24px_rgba(0,0,0,0.28)]
            "
          >
            <HeartPulse size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <strong className="block font-manrope text-base font-extrabold tracking-[-0.4px] text-text">
              OncoTwin
            </strong>
            <span className="mt-0.75 block text-[8px] tracking-[1.35px] text-[#78939e]">
              CLINICAL INTELLIGENCE
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="ml-auto grid place-items-center rounded-lg p-2 text-[#a2b6bf] transition hover:bg-white/5 hover:text-white md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Main navigation */}
        <div className="mb-3 px-2.75 text-[9px] font-bold tracking-[1.5px] text-[#68818e]">
          WORKSPACE
        </div>

        <nav className="grid gap-1.5" aria-label="Workspace navigation">
          {navItems.map(({ label, icon: Icon }) => {
            const isActive = active === label;

            return (
              <button
                key={label}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onNavigate(label)}
                className={`
                  group flex h-10.75 w-full items-center gap-3
                  rounded-[11px] border px-2.75
                  text-left text-xs font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? 'border-[#65d9cc]/17 bg-linear-to-r from-[#379fe0]/17 to-[#236497]/8 text-teal shadow-[inset_3px_0_0_#75caff,4px_5px_14px_rgba(0,0,0,0.12)]'
                      : 'border-transparent bg-transparent text-muted hover:bg-[#8bb8be]/[0.07] hover:text-[#d9e8e9]'
                  }
                `}
              >
                <Icon
                  size={18}
                  className="shrink-0 transition-colors"
                />

                <span className="flex-1">{label}</span>

                {label === 'AI Predictions' && (
                  <span className="h-1.75 w-1.75 rounded-full bg-teal shadow-[0_0_10px_#75caff]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom preferences */}
        <div className="mt-auto">
          <div className="mb-3 mt-6.25 px-2.75 text-[9px] font-bold tracking-[1.5px] text-[#68818e]">
            PREFERENCES
          </div>

          <div className="grid gap-1.5">
            <button
              type="button"
              className="flex h-10.75 w-full items-center gap-3 rounded-[11px] border border-transparent px-2.75 text-left text-xs font-medium text-muted transition hover:bg-[#8bb8be]/[0.07] hover:text-[#d9e8e9]"
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>

            <button
              type="button"
              className="flex h-10.75 w-full items-center gap-3 rounded-[11px] border border-transparent px-2.75 text-left text-xs font-medium text-muted transition hover:bg-[#8bb8be]/[0.07] hover:text-[#d9e8e9]"
            >
              <CircleHelp size={18} />
              <span>Help &amp; support</span>
            </button>
          </div>

          {/* User profile */}
          <div className="mt-5 flex items-center gap-2.5 border-t border-white/8 px-1.25 pb-4.25 pt-4.25">
            <div className="grid h-8.5 w-8.5 shrink-0 place-items-center rounded-full border border-[#65d9cc]/17 bg-linear-to-br from-[#244a6b] to-[#142e47] text-[11px] font-bold text-teal shadow-[10px_10px_24px_rgba(0,0,0,0.28)]">
              DR
            </div>

            <div className="min-w-0 flex-1">
              <strong className="block truncate text-[11px] font-semibold text-text">
                Dr. Demo User
              </strong>
              <span className="mt-0.75 block truncate text-[9px] text-#91a6b2">
                Oncology workspace
              </span>
            </div>

            <ChevronDown size={15} className="shrink-0 text-[#78909b]" />
          </div>
        </div>
      </aside>
    </>
  );
}
