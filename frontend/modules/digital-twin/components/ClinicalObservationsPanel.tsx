
'use client';

import { Database, RefreshCw } from 'lucide-react';
import type { TwinObservation } from '@/services/observationService';
import { panelClass } from '../styles';

type ClinicalObservationsPanelProps = {
  observations: TwinObservation[];
  loading: boolean;
  error: string;
};

export default function ClinicalObservationsPanel({
  observations,
  loading,
  error,
}: ClinicalObservationsPanelProps) {
  return (
    <section className={`${panelClass} mb-5`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
            Clinical observations
          </h2>
          <p className="mt-1 text-[9px] text-[#829aa4]">
            Biomarkers, measurements and clinical findings recorded for this patient.
          </p>
        </div>
        <Database size={19} className="shrink-0 text-teal" />
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-4 text-[10px] text-[#829aa4]">
          <RefreshCw size={14} className="animate-spin text-teal" />
          Loading clinical observations...
        </div>
      ) : error ? (
        <p className="py-3 text-[10px] text-amber-300">
          {error}
        </p>
      ) : observations.length > 0 ? (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2.5 py-1 text-[8px] font-bold text-[#5bd2bd]">
              {observations.length} observations
            </span>
            <span className="text-[8px] text-[#829aa4]">
              Retrieved from Twin Engine
            </span>
          </div>

          <div className="space-y-2.5">
            {observations.map(observation => (
              <div
                key={observation.id}
                className="rounded-[10px] border border-[rgba(148,188,197,0.1)] bg-[rgba(6,16,25,0.28)] p-3"
              >
                <div className="flex flex-col justify-between gap-3 min-[600px]:flex-row min-[600px]:items-start">
                  <div className="min-w-0">
                    <h3 className="text-[11px] font-bold text-[#e7f1f2]">
                      {observation.observation_name}
                    </h3>

                    <p className="mt-1 text-[8px] capitalize text-[#829aa4]">
                      {observation.observation_type.replace(/_/g, ' ')}
                    </p>

                    <p className="mt-2 text-[8px] text-[#78919c]">
                      Observed: {new Date(observation.observed_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="shrink-0 min-[600px]:text-right">
                    <p className="text-[17px] font-extrabold text-[#5bd2bd]">
                      {typeof observation.value === 'object' &&
                      observation.value !== null
                        ? JSON.stringify(observation.value)
                        : String(observation.value)}
                      {observation.unit ? ` ${observation.unit}` : ''}
                    </p>

                    <span className="mt-2 inline-flex rounded-full border border-amber-400/20 bg-amber-400/5 px-2 py-1 text-[8px] font-bold capitalize text-amber-300">
                      {observation.verification_status}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-2.5">
                  <span className="text-[8px] text-[#78919c]">
                    Source: {observation.source || 'Not specified'}
                  </span>

                  <span className="font-mono text-[7px] text-[#607985]">
                    ID: {observation.id.slice(0, 8)}...
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="py-3 text-[10px] text-[#829aa4]">
          No clinical observations have been recorded for this patient.
        </p>
      )}

      <p className="mt-4 border-t border-white/8 pt-3 text-[8px] leading-[1.6] text-[#78919c]">
        Demo note: Synthetic observations are for software demonstration
        only and are not validated clinical measurements.
      </p>
    </section>
  );
}
