'use client';

import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

type AppShellProps = {
  active: string;
  menuOpen: boolean;
  patientName?: string;
  query: string;
  onNavigate: (label: string) => void;
  onMenuClose: () => void;
  onMenuOpen: () => void;
  onQueryChange: (value: string) => void;
  children: ReactNode;
};

export default function AppShell({
  active,
  menuOpen,
  patientName,
  query,
  onNavigate,
  onMenuClose,
  onMenuOpen,
  onQueryChange,
  children,
}: AppShellProps) {
  return (
    <main
      className="
        flex min-h-screen w-full
        bg-[linear-gradient(135deg,rgba(255,255,255,0.012),transparent_45%)]
      "
    >
      <Sidebar
        active={active}
        menuOpen={menuOpen}
        onNavigate={onNavigate}
        onClose={onMenuClose}
      />

      <section className="min-w-0 flex-1">
        <Topbar
          active={active}
          patientName={patientName}
          query={query}
          onQueryChange={onQueryChange}
          onMenuOpen={onMenuOpen}
        />

        <div className="mx-auto w-full max-w-375 px-3.75 py-5.5 sm:px-5.5 sm:py-6.25 md:px-9 md:py-7.5">
          {children}
        </div>
      </section>
    </main>
  );
}
