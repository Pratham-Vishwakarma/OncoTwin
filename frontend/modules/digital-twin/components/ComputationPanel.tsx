'use client';

import { Brain, RefreshCw } from 'lucide-react';
import { panelClass } from '../styles';

type ComputationPanelProps = {
  loading: boolean;
  error: string;
  onRun: () => void;
};

export default function ComputationPanel({
  loading,
  error,
  onRun,
}: ComputationPanelProps) {
  return (
    <section className={`${panelClass} mb-5`}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[rgba(65,211,190,0.18)] bg-[rgba(65,211,190,0.09)]">
            <Brain size={17} className="text-[#41d3be]" />
          </div>

          <div>
            <h3 className="text-[14px] font-bold text-[#e7f1f2]">
              Computational Engine
            </h3>
            <p className="mt-1 text-[9px] text-[#829aa4]">
              Analyse Digital Twin data and extract clinical features.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRun}
          disabled={loading}
          className="flex shrink-0 items-center gap-2 rounded-xl border border-[rgba(65,211,190,0.25)] bg-[linear-gradient(135deg,#167f79,#25b9a5)] px-4 py-2.5 text-[10px] font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={13}
            className={loading ? 'animate-spin' : ''}
          />
          {loading ? 'Processing...' : 'Run Computation'}
        </button>
      </div>

      {error && (
        <p className="mt-3 rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-[10px] text-red-300">
          {error}
        </p>
      )}
    </section>
  );
}