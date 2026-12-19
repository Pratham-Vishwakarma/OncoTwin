'use client';

import { Clock3 } from 'lucide-react';
import type { TwinState } from '@/services/digitalTwinService';
import { panelClass } from '../styles';

type StateVersionHistoryProps = {
  stateHistory: TwinState[];
};

export default function StateVersionHistory({
  stateHistory,
}: StateVersionHistoryProps) {
  return (
    <section className={`${panelClass} mb-5`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
            State version history
          </h2>
          <p className="mt-1 text-[9px] text-[#829aa4]">
            Historical snapshots of the patient Digital Twin.
          </p>
        </div>
        <Clock3 size={19} className="shrink-0 text-teal" />
      </div>

      {stateHistory.length > 0 ? (
        <div className="space-y-2.5">
          {stateHistory.map(state => (
            <div
              key={state.id}
              className="flex flex-col justify-between gap-2 rounded-[10px] border border-[rgba(148,188,197,0.1)] bg-[rgba(6,16,25,0.28)] p-3 min-[600px]:flex-row min-[600px]:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold text-[#e7f1f2]">
                    Version {state.version}
                  </span>

                  {state.is_current && (
                    <span className="rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2 py-0.75 text-[8px] font-bold text-[#5bd2bd]">
                      Current
                    </span>
                  )}
                </div>

                <p className="mt-1 text-[8px] capitalize text-[#829aa4]">
                  {state.state_type} state
                </p>

                <p className="mt-1 break-all font-mono text-[8px] text-[#78919c]">
                  {state.id}
                </p>
              </div>

              <span className="shrink-0 text-[9px] text-[#829aa4]">
                {new Date(state.created_at).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-3 text-[10px] text-[#829aa4]">
          No historical state versions are available.
        </p>
      )}
    </section>
  );
}
