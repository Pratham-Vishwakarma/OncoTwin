
'use client';

import { Activity, RefreshCw } from 'lucide-react';
import type { TwinState } from '@/services/digitalTwinService';
import { panelClass } from '../styles';

type ClinicalStatePanelProps = {
  currentState: TwinState | null;
  loading: boolean;
  error: string;
};

export default function ClinicalStatePanel({
  currentState,
  loading,
  error,
}: ClinicalStatePanelProps) {
  return (
    <section className={`${panelClass} mb-5`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
            Clinical state
          </h2>

          <p className="mt-1 text-[9px] text-[#829aa4]">
            Latest structured clinical information stored in the Digital Twin.
          </p>
        </div>

        <Activity size={19} className="shrink-0 text-teal" />
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-4 text-[10px] text-[#829aa4]">
          <RefreshCw size={14} className="animate-spin text-teal" />
          Loading clinical state...
        </div>
      ) : error ? (
        <p className="py-3 text-[10px] text-amber-300">
          {error}
        </p>
      ) : currentState ? (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2.5 py-1 text-[8px] font-bold text-[#5bd2bd]">
              Version {currentState.version}
            </span>

            <span className="rounded-full border border-white/8 bg-white/5 px-2.5 py-1 text-[8px] font-bold capitalize text-[#a9c3c8]">
              {currentState.state_type}
            </span>

            <span className="text-[8px] text-[#78919c]">
              Updated {new Date(currentState.created_at).toLocaleString()}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[650px]:grid-cols-2 min-[1000px]:grid-cols-3">
            {Object.entries(currentState.state_data || {}).map(
              ([key, value]) => (
                <div
                  key={key}
                  className="rounded-[10px] border border-[rgba(148,188,197,0.1)] bg-[rgba(6,16,25,0.28)] p-3"
                >
                  <span className="block text-[8px] font-bold uppercase tracking-[1px] text-[#78919c]">
                    {key.replace(/_/g, ' ')}
                  </span>

                  <p className="mt-2 wrap-break-words text-[11px] font-bold text-[#e7f1f2]">
                    {typeof value === 'object' && value !== null
                      ? JSON.stringify(value)
                      : String(value)}
                  </p>
                </div>
              )
            )}
          </div>

          {Object.keys(currentState.state_data || {}).length === 0 && (
            <p className="py-3 text-[10px] text-[#829aa4]">
              No clinical information has been added to this state yet.
            </p>
          )}
        </>
      ) : (
        <p className="py-3 text-[10px] text-[#829aa4]">
          No current clinical state is available.
        </p>
      )}
    </section>
  );
}
