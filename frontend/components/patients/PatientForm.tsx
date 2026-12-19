'use client';

import type { SyntheticEvent } from 'react';
import { Pencil, Plus, ShieldCheck, X } from 'lucide-react';

export type PatientFormValues = {
  name: string;
  dateOfBirth: string;
  age: string;
  stage: string;
  status: string;
  er: string;
  pr: string;
  her2: string;
};

type PatientFormProps = {
  form: PatientFormValues;
  onChange: (field: keyof PatientFormValues, value: string) => void;
  onClose: () => void;
  onSubmit: (event: SyntheticEvent<HTMLFormElement>) => void;
  mode?: 'create' | 'edit';
};

export default function PatientForm({
  form,
  onChange,
  onClose,
  onSubmit,
  mode = 'create'
}: PatientFormProps) {
  const inputClass =
    'font-normal mt-2 w-full rounded-xl border border-white/8 bg-bg2 px-3.5 py-3 text-xs text-text outline-none transition focus:border-teal/50 focus:ring-2 focus:ring-teal/10';

  const labelClass = 'block text-xs font-semibold text-muted';

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="patient-form-title"
        className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-panel p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
        onSubmit={onSubmit}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              id="patient-form-title"
              className="font-manrope text-lg font-bold text-text"
            >
              {mode === 'edit' ? 'Edit patient details' : 'Register demo patient'}
            </h2>
            <p className="mt-1 text-xs text-muted">
              {mode === 'edit'
                ? 'Update the patient profile and clinical details.'
                : 'Create a synthetic patient profile for UI testing.'}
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
          <label className={labelClass} htmlFor="patient-name">
            Patient full name
            <input
              id="patient-name"
              name="patientName"
              required
              className={inputClass}
              value={form.name}
              onChange={(event) => onChange('name', event.target.value)}
              placeholder="e.g. Aditi Kulkarni"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className={labelClass} htmlFor="patient-dob">
              Date of Birth
              <input
                id="patient-dob"
                name="dateOfBirth"
                required
                type="date"
                max={new Date().toISOString().split('T')[0]}
                className={inputClass}
                value={form.dateOfBirth}
                onChange={(event) =>
                  onChange('dateOfBirth', event.target.value)
                }
              />
            </label>

            <label className={labelClass} htmlFor="patient-age">
              Calculated Age
              <input
                id="patient-age"
                name="patientAge"
                readOnly
                type="number"
                className={`${inputClass} cursor-not-allowed opacity-70`}
                value={form.age}
                placeholder="Automatically calculated"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Clinical stage
              <select
                className={inputClass}
                value={form.stage}
                onChange={(event) => onChange('stage', event.target.value)}
              >
                <option>Stage I</option>
                <option>Stage II</option>
                <option>Stage III</option>
                <option>Stage IV</option>
              </select>
            </label>

            <label className={labelClass}>
              Care status
              <select
                className={inputClass}
                value={form.status}
                onChange={(event) => onChange('status', event.target.value)}
              >
                <option>Under review</option>
                <option>Active treatment</option>
                <option>Follow-up</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(['er', 'pr', 'her2'] as const).map((key) => (
              <label className={labelClass} key={key}>
                {key.toUpperCase()}
                <select
                  className={inputClass}
                  value={form[key]}
                  onChange={(event) => onChange(key, event.target.value)}
                >
                  <option>Positive</option>
                  <option>Negative</option>
                  <option>Unknown</option>
                </select>
              </label>
            ))}
          </div>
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
            {mode === 'edit' ? <Pencil size={15} /> : <Plus size={15} />}
            {mode === 'edit' ? 'Save changes' : 'Create demo patient'}
          </button>
        </div>
      </form>
    </div>
  );
}
