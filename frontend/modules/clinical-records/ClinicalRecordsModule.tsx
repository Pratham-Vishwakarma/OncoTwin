
'use client';

import { FileText, Plus, ShieldCheck, ChevronDown } from 'lucide-react';

import type { Patient } from '@/types/patient';
import type { ClinicalRecord } from '@/types/clinicalRecord';

type ClinicalRecordsModuleProps = {
  patients: Patient[];
  records: ClinicalRecord[];
  recordPatient: string;
  onRecordPatientChange: (value: string) => void;
  onAddRecord: () => void;
};

export default function ClinicalRecordsModule({
  patients,
  records,
  recordPatient,
  onRecordPatientChange,
  onAddRecord,
}: ClinicalRecordsModuleProps) {
  const patientRecords = records.filter(
    (record) => record.patientId === recordPatient
  );

  const panelClass =
    'min-w-0 rounded-[15px] border border-[rgba(148,188,197,0.13)] bg-linear-to-br from-[rgba(28,47,63,0.83)] to-[rgba(18,34,48,0.82)] p-[18px_19px] shadow-[var(--shadow)] backdrop-blur-[16px]';

  return (
    <>
      {/* Page Heading */}
      <div className="mb-5.25 flex items-start justify-between gap-4 max-[600px]:flex-col">
        <div>
          <div className="mb-1.75 text-[9px] font-bold tracking-[1.3px] text-teal">
            ONCOTWIN / PATIENT DOCUMENTATION
          </div>

          <h1 className="font-[Manrope] text-[23px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            Clinical Records
          </h1>

          <p className="mt-1.5 text-[10px] text-muted">
            View clinical documents and patient medical history.
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center rounded-full border border-white/8 bg-white/5 px-2.25 py-1.25 text-[8px] font-bold text-muted">
          Demo records
        </span>
      </div>

      {/* Synthetic Data Banner */}
      <div className="mb-4.25 flex items-center gap-2.5 rounded-[11px] border border-[rgba(55,190,174,0.16)] bg-[rgba(55,190,174,0.055)] px-3.5 py-3 text-[10px] leading-[1.6] text-[#a9c3c8]">
        <ShieldCheck size={17} className="shrink-0 text-teal" />

        <span>
          <strong className="font-bold text-[#5bd2bd]">
            Synthetic data only.
          </strong>{' '}
          These records are examples for interface testing.
        </span>
      </div>

      {/* Patient Selection */}
      <section className={`${panelClass} mb-5`}>
        <div className="mb-3">
          <h3 className="font-[Manrope] text-xs font-bold text-[#e7f1f2]">
            Select patient
          </h3>

          <p className="mt-1.25 text-[9px] text-[#829aa4]">
            Choose a patient to view their clinical records.
          </p>
        </div>

        <div className="relative w-full max-w-90">
          <select
            id="clinical-record-patient"
            name="clinicalRecordPatient"
            className="h-10 w-full cursor-pointer appearance-none rounded-[9px] border border-[rgba(148,188,197,0.13)] bg-[rgba(6,16,25,0.4)] pl-5 pr-3 text-[10px] text-[#c2d1d5] outline-none transition-colors focus:border-[rgba(55,190,174,0.4)] [&>option]:bg-[#142432] [&>option]:text-[#e7f1f2]"
            value={recordPatient}
            onChange={(e) => onRecordPatientChange(e.target.value)}
          >
            {patients.map((patient) => (
              <option key={patient.patientId} value={patient.patientId}>
                {patient.patientId} — {patient.name}
              </option>
            ))}
          </select>

          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#94bcc5]"
          />
        </div>
      </section>

      {/* Medical Documents Heading */}
      <div className="mb-3.5 flex items-center justify-between gap-3 max-[480px]:items-start">
        <div>
          <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
            Medical documents
          </h2>

          <p className="mt-1 text-[9px] text-[#829aa4]">
            {patientRecords.length} records found
          </p>
        </div>

        <button
          type="button"
          onClick={onAddRecord}
          className="inline-flex shrink-0 items-center gap-1.75 rounded-[9px] border border-[rgba(55,190,174,0.2)] bg-linear-to-br from-[#31bba9] to-[#238f89] px-3.25 py-2.25 text-[10px] font-bold text-[#06221f] shadow-[0_4px_14px_rgba(35,180,160,0.15)] transition-all duration-200 hover:-translate-y-px hover:brightness-110 active:translate-y-0"
        >
          <Plus size={16} />
          Add record
        </button>
      </div>

      {/* Medical Documents Grid */}
      <div className="grid grid-cols-1 gap-3.5 min-[650px]:grid-cols-2 min-[1100px]:grid-cols-3">
        {patientRecords.map((record) => (
          <article
            className={`${panelClass} transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(55,190,174,0.22)]`}
            key={record.recordId}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="mb-1.5 block text-[8px] font-bold uppercase tracking-[1px] text-teal">
                  {record.recordType}
                </span>

                <h3 className="font-[Manrope] text-[12px] font-bold leading-normal text-[#e7f1f2]">
                  {record.title}
                </h3>
              </div>

              <FileText
                size={20}
                className="shrink-0 text-teal opacity-85"
              />
            </div>

            <p className="mt-3 text-[11px] leading-[1.7] text-muted">
              {record.details}
            </p>

            <div className="mt-4 border-t border-white/8 pt-3 text-[9px] text-[#78919c]">
              Record ID: {record.recordId}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[9px] text-muted">
                {record.recordDate}
              </span>

              <span className="inline-flex rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2.25 py-1.25 text-[8px] font-bold text-[#5bd2bd]">
                {record.status}
              </span>
            </div>
          </article>
        ))}

        {/* Empty State */}
        {patientRecords.length === 0 && (
          <div className={`${panelClass} min-[650px]:col-span-2 min-[1100px]:col-span-3`}>
            <div className="flex items-center gap-3.25 py-4">
              <FileText size={22} className="shrink-0 text-[#78919c]" />

              <div>
                <strong className="text-[11px] font-bold text-[#c2d1d5]">
                  No clinical records found
                </strong>

                <p className="mt-1.25 text-[9px] text-[#829aa4]">
                  No documents are available for this patient yet.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
