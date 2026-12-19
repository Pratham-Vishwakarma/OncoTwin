
'use client';

import {
  Activity,
  ArrowUpRight,
  Dna,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  Users,
} from 'lucide-react';

import type { Patient } from '@/types/patient';

type PredictionsModuleProps = {
  patients: Patient[];
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient | null) => void;
  onViewPatients: () => void;
};

const predictionModules = [
  {
    title: 'Recurrence prediction',
    description: 'Recurrence risk estimation',
    icon: Activity,
  },
  {
    title: 'Survival analysis',
    description: 'Time-to-event modelling',
    icon: HeartPulse,
  },
  {
    title: 'Treatment response',
    description: 'Treatment outcome estimation',
    icon: FlaskConical,
  },
  {
    title: 'Model explainability',
    description: 'Feature contribution analysis',
    icon: Dna,
  },
];

const integrationSteps = [
  ['Recurrence model', 'Survival classification / time-to-event'],
  ['Survival model', 'Cox proportional hazards / survival forest'],
  ['Response model', 'Treatment response classification'],
  ['Explainability', 'SHAP feature importance'],
];

const evaluationMetrics = [
  ['Concordance index (C-index)', 'Survival model'],
  ['ROC-AUC', 'Classification model'],
  ['Brier score', 'Prediction calibration'],
  ['SHAP values', 'Model interpretability'],
];

const mutedTag =
  'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-muted';

const panelClass =
  'rounded-2xl border border-white/[0.08] bg-panel p-5 shadow-[0_12px_35px_rgba(0,0,0,0.12)]';

export default function PredictionsModule({
  patients,
  selectedPatient,
  onSelectPatient,
  onViewPatients,
}: PredictionsModuleProps) {
  return (
    <>
      {/* Page heading */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 text-[10px] font-bold tracking-[0.2em] text-teal">
            ONCOTWIN / INTELLIGENCE WORKSPACE
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-text">
            AI Prediction Workspace
          </h1>
          <p className="mt-1 text-sm text-muted">
            Research-driven breast cancer outcome prediction and model analysis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-text transition hover:border-teal/30 hover:bg-teal/10"
            onClick={onViewPatients}
          >
            <Users size={16} />
            Patient directory
          </button>
        </div>
      </div>

      {/* Research prototype notice */}
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-teal/20 bg-teal/5 px-4 py-3 text-xs leading-relaxed text-muted">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-teal" />
        <span>
          <strong className="text-text">Research prototype.</strong>{' '}
          No trained or clinically validated prediction model is currently
          connected. No clinical predictions are displayed.
        </span>
      </div>

      {/* Prediction subject */}
      <section className={`${panelClass} mb-4`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-text">
              Prediction subject
            </h3>
            <p className="mt-1 text-xs text-muted">
              Select a synthetic patient for future model integration.
            </p>
          </div>
          <span className={mutedTag}>Demo data</span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <select
            id="prediction-patient"
            name="predictionPatient"
            className="min-w-60 rounded-xl border border-white/10 bg-bg2 px-3 py-3 text-xs text-text outline-none transition focus:border-teal/50"
            value={selectedPatient?.patientId || ''}
            onChange={(e) => {
              const patient = patients.find(
                (p) => p.patientId === e.target.value
              );
              onSelectPatient(patient || null);
            }}
          >
            <option value="">Choose a patient</option>
            {patients.map((patient) => (
              <option key={patient.patientId} value={patient.patientId}>
                {patient.patientId} — {patient.name}
              </option>
            ))}
          </select>

          <button
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-text transition hover:border-teal/30 hover:bg-teal/10"
            onClick={onViewPatients}
          >
            View patient records
            <ArrowUpRight size={15} />
          </button>
        </div>

        {selectedPatient && (
          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            Selected: {selectedPatient.name} · {selectedPatient.stage} · ER{' '}
            {selectedPatient.er} · PR {selectedPatient.pr} · HER2{' '}
            {selectedPatient.her2}
          </p>
        )}
      </section>

      {/* Prediction modules */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-text">
            Prediction modules
          </h2>
          <p className="mt-1 text-xs text-muted">
            Planned machine learning endpoints
          </p>
        </div>
        <span className={mutedTag}>Integration pending</span>
      </div>

      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {predictionModules.map(({ title, description, icon: Icon }) => (
          <article
            className="relative overflow-hidden rounded-2xl border border-white/8 bg-panel p-4"
            key={title}
          >
            <div className="mb-5 flex items-center justify-between gap-2 text-xs font-medium text-muted">
              <span>{title}</span>
              <Icon size={18} className="shrink-0 text-teal" />
            </div>
            <div className="text-xl font-semibold text-text">Pending</div>
            <div className="mt-2 text-[11px] text-muted">{description}</div>
          </article>
        ))}
      </div>

      {/* Integration and evaluation */}
      <div className="mb-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <article className={panelClass}>
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-text">
                Model integration status
              </h3>
              <p className="mt-1 text-xs text-muted">
                Research model deployment readiness
              </p>
            </div>
            <span className={mutedTag}>Not connected</span>
          </div>

          <div className="space-y-5">
            {integrationSteps.map(([name, description]) => (
              <div className="flex items-center gap-3" key={name}>
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-teal/15 bg-teal/10 text-teal">
                  <Activity size={16} />
                </div>

                <div className="min-w-0 flex-1">
                  <strong className="block text-xs font-semibold text-text">
                    {name}
                  </strong>
                  <span className="mt-1 block text-[11px] text-muted">
                    {description}
                  </span>
                </div>

                <span className={mutedTag}>Pending</span>
              </div>
            ))}
          </div>
        </article>

        <article className={panelClass}>
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-text">
                Model evaluation
              </h3>
              <p className="mt-1 text-xs text-muted">
                Performance metrics after model validation
              </p>
            </div>
            <span className={mutedTag}>No results</span>
          </div>

          <div className="space-y-5">
            {evaluationMetrics.map(([metric, description]) => (
              <div key={metric}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-text">
                    {metric}
                  </span>
                  <strong className="text-[10px] font-medium text-muted">
                    Not available
                  </strong>
                </div>
                <div className="mt-1 text-[11px] text-muted">
                  {description}
                </div>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* Prediction execution */}
      <article className={`${panelClass} mt-4`}>
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-text">
              Prediction execution
            </h3>
            <p className="mt-1 text-xs text-muted">
              Run a prediction after a validated model is connected.
            </p>
          </div>
          <span className={mutedTag}>Disabled</span>
        </div>

        <div className="flex flex-col gap-4 rounded-xl border border-dashed border-white/10 bg-white/2 p-5 sm:flex-row sm:items-center">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-teal/20 bg-teal/10 text-teal">
            <FlaskConical size={22} />
          </div>

          <div>
            <strong className="text-sm font-semibold text-text">
              No trained model connected
            </strong>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Connect the approved model API and patient feature schema
              before enabling prediction execution.
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-muted">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal" />
          <span>
            Research outputs must be validated and are not clinical recommendations.
          </span>
        </div>
      </article>
    </>
  );
}
