
import type { Patient } from '@/types/patient';
import {
  Activity,
  CalendarDays,
  Pencil,
  Trash2,
} from 'lucide-react';

type PatientProfileProps = {
  patient: Patient;
  onEdit: () => void;
  onDelete: () => void;
};

export default function PatientProfile({ 
  patient, 
  onEdit, 
  onDelete,
}: PatientProfileProps) {
  const receptors = [
    ['ER', patient.er],
    ['PR', patient.pr],
    ['HER2', patient.her2],
  ];

  return (
    <div className="grid grid-cols-1 gap-3.5 min-[801px]:grid-cols-2">
      {/* Patient hero */}
      <article className="col-span-full flex items-center gap-4 rounded-[15px] border border-white/8 bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-5.5 shadow-(--shadow) backdrop-blur-lg">
        <div className="grid size-14.5 shrink-0 place-items-center rounded-full border border-[rgba(101,217,204,0.2)] bg-linear-to-br from-[#28547a] to-[#193a56] text-base font-semibold text-teal shadow-(--shadow)">
          {patient.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
        </div>

        <div className="min-w-0">
          <div className="mb-2.25 text-[9px] font-bold tracking-[1.5px] text-[#6f9c9d]">
            {patient.patientId} · DEMO RECORD
          </div>

          <h2 className="m-0 font-[Manrope] text-xl font-extrabold text-text">
            {patient.name}
          </h2>

          <p className="mt-1.5 mb-2.25 text-[10px] text-muted">
            {patient.age} years · {patient.sex} · {patient.cancer}
          </p>

          <span className="ml-1.5 rounded-full border border-[rgba(101,217,204,0.15)] bg-[rgba(101,217,204,0.1)] px-2 py-1 text-[8px] font-bold text-teal">
            {patient.status}
          </span>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="ml-auto inline-flex shrink-0 items-center gap-2 rounded-[9px] border border-[rgba(55,190,174,0.2)] bg-[rgba(55,190,174,0.08)] px-3 py-2 text-[10px] font-semibold text-teal transition-all hover:bg-[rgba(55,190,174,0.15)]"
        >
          <Pencil size={14} />
          Edit Patient
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="inline-flex shrink-0 items-center gap-2 rounded-[9px] border border-red-500/20 bg-red-500/8 px-3 py-2 text-[10px] font-semibold text-red-400 transition-all hover:bg-red-500/15"
        >
          <Trash2 size={14} />
          Delete Patient
        </button>

      </article>

      {/* Clinical statistics */}
      <div className="col-span-full mb-0 grid grid-cols-2 gap-3.25 max-[480px]:grid-cols-1">
        <article className="relative isolate overflow-hidden rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-4 shadow-(--shadow) backdrop-blur-lg after:pointer-events-none after:absolute after:-right-10 after:-top-10 after:h-25 after:w-25 after:rounded-full after:bg-teal/5 after:content-[''] after:blur-sm">
          <div className="relative z-10 flex items-center justify-between text-[9px] text-[#92a8b2]">
            Clinical stage
            <Activity size={16} className="text-teal opacity-85" />
          </div>

          <div className="relative z-10 mt-3.25 font-[Manrope] text-[26px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            {patient.stage}
          </div>

          <div className="relative z-10 mt-1.25 text-[9px] text-[#78919c]">
            Demo clinical classification
          </div>
        </article>

        <article className="relative isolate overflow-hidden rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-4 shadow-(--shadow) backdrop-blur-lg after:pointer-events-none after:absolute after:-right-10 after:-top-10 after:h-25 after:w-25 after:rounded-full after:bg-teal/5 after:content-[''] after:blur-sm">
          <div className="relative z-10 flex items-center justify-between text-[9px] text-[#92a8b2]">
            Last updated
            <CalendarDays size={16} className="text-teal opacity-85" />
          </div>

          <div className="relative z-10 mt-3.25 font-[Manrope] text-[17px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            {patient.updated}
          </div>

          <div className="relative z-10 mt-3.25 text-[9px] text-[#78919c]">
            Synthetic record date
          </div>
        </article>
      </div>

      {/* Receptor profile */}
      <article className="min-w-0 rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-[18px_19px] shadow-(--shadow) backdrop-blur-lg">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="m-0 font-[Manrope] text-xs font-bold text-[#e2edef]">
              Receptor profile
            </h3>
            <p className="mt-1.5 text-[9px] text-muted">
              Illustrative biomarker status
            </p>
          </div>

          <span className="rounded-full border border-[rgba(101,217,204,0.15)] bg-[rgba(101,217,204,0.1)] px-2 py-1.25 text-[8px] font-bold text-teal">
            Demo
          </span>
        </div>

        <div className="mt-4.25 grid grid-cols-3 gap-2.5 max-[480px]:gap-1.5">
          {receptors.map(([key, value]) => (
            <div
              className="rounded-[11px] border border-white/8 bg-[rgba(5,18,27,0.28)] p-3.5 shadow-(--inset) max-[480px]:p-2.5"
              key={key}
            >
              <span className="block text-[9px] text-[#829aa4]">
                {key}
              </span>
              <strong className="mt-2 block text-xs text-teal">
                {value}
              </strong>
            </div>
          ))}
        </div>
      </article>

      {/* Digital twin status */}
      <article className="min-w-0 rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-[18px_19px] shadow-(--shadow) backdrop-blur-lg">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="m-0 font-[Manrope] text-xs font-bold text-[#e2edef]">
              Digital twin status
            </h3>
            <p className="mt-1.5 text-[9px] text-muted">
              Longitudinal data and prediction services are not connected yet.
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-white/8 bg-[rgba(151,171,180,0.09)] px-2 py-1.25 text-[8px] font-bold text-muted">
            Not connected
          </span>
        </div>

        <p className="mt-4.25 mb-0 text-[10px] leading-[1.7] text-muted">
          This profile is a frontend demonstration record. Clinical
          documents, follow-up events and validated AI outputs will be
          connected in later development stages.
        </p>
      </article>
    </div>
  );
}
