
'use client';

import { CalendarDays, RefreshCw } from 'lucide-react';
import type { TimelineEvent } from '@/services/timelineService';
import { panelClass } from '../styles';

type PatientTimelineProps = {
  timeline: TimelineEvent[];
  loading: boolean;
  error: string | null;
};

export default function PatientTimeline({
  timeline,
  loading,
  error,
}: PatientTimelineProps) {
  return (
    <section className={`${panelClass} mb-5`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
            Patient timeline
          </h2>
          <p className="mt-1 text-[9px] text-[#829aa4]">
            Chronological history of diagnoses, treatments and clinical events.
          </p>
        </div>
        <CalendarDays size={19} className="shrink-0 text-teal" />
      </div>

      {loading ? (
        <div className="flex items-center gap-2 py-4 text-[10px] text-[#829aa4]">
          <RefreshCw size={14} className="animate-spin text-teal" />
          Loading patient timeline...
        </div>
      ) : error ? (
        <p className="py-3 text-[10px] text-amber-300">
          {error}
        </p>
      ) : timeline.length > 0 ? (
        <>
          <div className="mb-3">
            <span className="rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2.5 py-1 text-[8px] font-bold text-[#5bd2bd]">
              {timeline.length} events
            </span>
          </div>

          <div className="relative space-y-4 pl-5">
            <div className="absolute bottom-2 left-1.25 top-2 w-px bg-[rgba(55,190,174,0.2)]" />

            {timeline.map(event => (
              <div key={event.id} className="relative">
                <span className="absolute -left-5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#31bba9] bg-[#142432]" />

                <div className="rounded-[10px] border border-[rgba(148,188,197,0.1)] bg-[rgba(6,16,25,0.28)] p-3">
                  <div className="flex flex-col justify-between gap-2 min-[600px]:flex-row min-[600px]:items-start">
                    <div>
                      <h3 className="text-[11px] font-bold text-[#e7f1f2]">
                        {event.title}
                      </h3>

                      <span className="mt-1 inline-flex rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2 py-1 text-[8px] font-bold capitalize text-[#5bd2bd]">
                        {event.event_type.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <span className="shrink-0 text-[8px] text-[#829aa4]">
                      {new Date(event.occurred_at).toLocaleString()}
                    </span>
                  </div>

                  {event.description && (
                    <p className="mt-2 text-[9px] leading-[1.7] text-[#a9c3c8]">
                      {event.description}
                    </p>
                  )}

                  {Object.keys(event.event_data || {}).length > 0 && (
                    <div className="mt-3 grid grid-cols-1 gap-2 border-t border-white/8 pt-3 min-[600px]:grid-cols-2">
                      {Object.entries(event.event_data).map(([key, value]) => (
                        <div key={key}>
                          <span className="block text-[8px] font-bold uppercase tracking-[1px] text-[#78919c]">
                            {key.replace(/_/g, ' ')}
                          </span>

                          <p className="mt-1 wrap-break-words text-[9px] font-semibold text-[#e7f1f2]">
                            {typeof value === 'object' && value !== null
                              ? JSON.stringify(value)
                              : String(value)}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="py-3 text-[10px] text-[#829aa4]">
          No timeline events have been recorded for this patient.
        </p>
      )}

      <p className="mt-4 border-t border-white/8 pt-3 text-[8px] text-[#78919c]">
        Timeline events are retrieved from the Twin Engine. Synthetic events
        are for demonstration purposes only.
      </p>
    </section>
  );
}
