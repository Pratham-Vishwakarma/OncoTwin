'use client';

import type { SyntheticEvent } from 'react';
import { Plus, ShieldCheck, X } from 'lucide-react';

export type ClinicalRecordFormValues = {
  recordType: string;
  title: string;
  recordDate: string;
  details: string;
};

type ClinicalRecordFormProps = {
  form: ClinicalRecordFormValues;
  onChange: (field: keyof ClinicalRecordFormValues, value: string) => void;
  onClose: () => void;
  onSubmit: (event: SyntheticEvent<HTMLFormElement>) => void;
};

export default function ClinicalRecordForm({
  form,
  onChange,
  onClose,
  onSubmit,
}: ClinicalRecordFormProps) {
  const inputClass =
    'font-normal mt-2 w-full rounded-xl border border-white/8 bg-[#101d2b] px-3.5 py-3 text-xs text-text outline-none transition placeholder:text-muted/60 focus:border-teal/50 focus:ring-2 focus:ring-teal/10';

  const labelClass = 'block text-xs font-semibold text-muted';

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="clinical-record-title"
        className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-panel p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              id="clinical-record-title"
              className="font-manrope text-lg font-bold text-text"
            >
              Add Clinical Record
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Add a document to the selected patient's record.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/8 text-muted transition hover:bg-white/5 hover:text-text"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <label className={labelClass}>
            Record Type
            <select
              className={inputClass}
              value={form.recordType}
              onChange={(event) =>
                onChange('recordType', event.target.value)
              }
            >
              <option>Diagnosis</option>
              <option>Laboratory</option>
              <option>Treatment</option>
              <option>Imaging</option>
              <option>Pathology</option>
              <option>Follow-up</option>
            </select>
          </label>

          <label className={labelClass} htmlFor="record-title">
            Document Title
            <input
              id="record-title"
              name="recordTitle"
              required
              className={inputClass}
              value={form.title}
              onChange={(event) =>
                onChange('title', event.target.value)
              }
              placeholder="e.g. MRI Report"
            />
          </label>

          <label className={labelClass} htmlFor="record-date">
            Record Date
            <input
              id="record-date"
              name="recordDate"
              required
              type="date"
              className={inputClass}
              value={form.recordDate}
              onChange={(event) =>
                onChange('recordDate', event.target.value)
              }
            />
          </label>

          <label className={labelClass}>
            Description
            <textarea
              required
              rows={4}
              className={`${inputClass} resize-y`}
              value={form.details}
              onChange={(event) =>
                onChange('details', event.target.value)
              }
              placeholder="Enter document details..."
            />
          </label>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-green/15 bg-green/5 px-3 py-3 text-xs text-green">
          <ShieldCheck size={15} className="shrink-0" />
          Demo-only information. Do not enter real patient data.
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold text-muted transition hover:bg-white/5 hover:text-text"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-xs font-bold text-bg transition hover:bg-teal2"
          >
            <Plus size={15} />
            Save Record
          </button>
        </div>
      </form>
    </div>
  );
}
