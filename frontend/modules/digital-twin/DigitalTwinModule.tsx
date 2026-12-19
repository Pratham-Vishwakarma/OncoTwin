'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  Brain,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Database,
  Dna,
  Fingerprint,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

import type { Patient } from '@/types/patient';

import {
  createPatientTwin,
  getPatientTwin,
  getPatientCurrentTwinState,
  getPatientTwinStateHistory,
  type DigitalTwin,
  type TwinState,
} from '@/services/digitalTwinService';
import {
  getPatientObservations,
  type TwinObservation,
} from '@/services/observationService';
import {
  getPatientTimeline,
  type TimelineEvent,
} from '@/services/timelineService';
import {
  computePatientTwin,
  type ComputationResult,
} from '@/services/computationService';

import {
  panelClass,
  statCardClass,
} from './styles';

import ComputationPanel from './components/ComputationPanel';
import ComputationResults from './components/ComputationResults';
import ClinicalStatePanel from './components/ClinicalStatePanel';
import ClinicalObservationsPanel from './components/ClinicalObservationsPanel';
import PatientTimeline from './components/PatientTimeline';
import StateVersionHistory from './components/StateVersionHistory';

type DigitalTwinModuleProps = {
  patients: Patient[];
};

export default function DigitalTwinModule({
  patients,
}: DigitalTwinModuleProps) {
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [twin, setTwin] = useState<DigitalTwin | null>(null);
  const [currentState, setCurrentState] = useState<TwinState | null>(null);
  const [stateHistory, setStateHistory] = useState<TwinState[]>([]);
  const [stateLoading, setStateLoading] = useState(false);
  const [stateError, setStateError] = useState('');
  const [observations, setObservations] = useState<TwinObservation[]>([]);
  const [observationLoading, setObservationLoading] = useState(false);
  const [observationError, setObservationError] = useState('');
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [timelineLoading, setTimelineLoading] = useState(false);
  const [timelineError, setTimelineError] = useState<string | null>(null);
  const [computation, setComputation] = useState<ComputationResult | null>(null);
  const [computationLoading, setComputationLoading] = useState(false);
  const [computationError, setComputationError] = useState('');

  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const selectedPatient = patients.find(
    patient => patient.patientId === selectedPatientId
  );

  useEffect(() => {
    setTwin(null);
    setCurrentState(null);
    setStateHistory([]);
    setStateError('');
    setStateLoading(false);
    setError('');
    setMessage('');
    setObservations([]);
    setObservationError('');
    setObservationLoading(false);
    setTimeline([]);
    setTimelineError(null);
    setTimelineLoading(false);
    setComputation(null);
    setComputationError('');
    setComputationLoading(false);

    if (!selectedPatientId) return;

    const patient = patients.find(
      item => item.patientId === selectedPatientId
    );

    if (!patient || patient.twinSyncStatus !== 'synced') {
      setError('This patient is not synchronized with Twin Engine.');
      return;
    }

    let cancelled = false;

    async function loadTwin() {
      setLoading(true);

      try {
        const result = await getPatientTwin(selectedPatientId);

        if (!cancelled) {
          setTwin(result);
          setStateLoading(true);
          setObservationLoading(true);
          setTimelineLoading(true);

          const [
            currentResult, 
            historyResult, 
            observationResult,
            timelineResult,
          ] =
            await Promise.allSettled([
              getPatientCurrentTwinState(selectedPatientId),
              getPatientTwinStateHistory(selectedPatientId),
              getPatientObservations(selectedPatientId),
              getPatientTimeline(selectedPatientId),
            ]);

          if (!cancelled) {
            if (currentResult.status === 'fulfilled') {
              setCurrentState(currentResult.value);
            } else {
              setStateError('Unable to retrieve current clinical state.');
            }

            if (historyResult.status === 'fulfilled') {
              setStateHistory(historyResult.value);
            } else {
              setStateError(previous =>
                previous
                  ? `${previous} Unable to retrieve state history.`
                  : 'Unable to retrieve state history.'
              );
            }

            if (observationResult.status === 'fulfilled') {
              setObservations(observationResult.value);
            } else {
              setObservationError('Unable to retrieve clinical observations.');
            }

            if (timelineResult.status === 'fulfilled') {
              setTimeline(timelineResult.value);
            } else {
              setTimelineError('Unable to retrieve patient timeline.');
            }

            setObservationLoading(false);
            setTimelineLoading(false);
          };
        }
      } catch (err) {
        if (!cancelled) {
          const text =
            err instanceof Error
              ? err.message
              : 'Unable to load Digital Twin';

          if (text.toLowerCase().includes('not found')) {
            setMessage('No Digital Twin exists for this patient yet.');
          } else {
            setError(text);
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
          setStateLoading(false);
          setObservationLoading(false);
          setTimelineLoading(false);
        }
      }
    }

    void loadTwin();

    return () => {
      cancelled = true;
    };
  }, [selectedPatientId, patients]);

  async function handleCreateTwin() {
    if (!selectedPatient) return;

    setCreating(true);
    setError('');
    setMessage('');

    try {
      const result = await createPatientTwin(
        selectedPatient.patientId
      );

      setTwin(result);
      setMessage('Digital Twin created successfully.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to create Digital Twin'
      );
    } finally {
      setCreating(false);
    }
  }

  async function handleRunComputation() {
    if (!selectedPatient) return;

    setComputationLoading(true);
    setComputationError('');
    setComputation(null);

    try {
      const result = await computePatientTwin(
        selectedPatient.patientId
      );

      setComputation(result);
    } catch (err) {
      setComputationError(
        err instanceof Error
          ? err.message
          : 'Unable to execute Digital Twin computation.'
      );
    } finally {
      setComputationLoading(false);
    }
  }

  const components = [
    {
      title: 'Clinical State',
      description:
        'Current structured state of the patient Digital Twin.',
      icon: Activity,
      status: 'Available',
      available: true,
    },
    {
      title: 'Observations',
      description:
        'Clinical and biological observations associated with the twin.',
      icon: Database,
      status: 'API available',
      available: true,
    },
    {
      title: 'Timeline',
      description:
        'Longitudinal events and changes in patient history.',
      icon: CalendarDays,
      status: 'API available',
      available: true,
    },
    {
      title: 'Molecular Integration',
      description:
        'Foundation for genomic and biomarker data integration.',
      icon: Dna,
      status: 'Planned',
      available: false,
    },
    {
      title: 'AI Intelligence',
      description:
        'Future integration of predictive and analytical models.',
      icon: Brain,
      status: 'Planned',
      available: false,
    },
    {
      title: 'Model Management',
      description:
        'Twin configuration, versioning and lifecycle management.',
      icon: Sparkles,
      status: 'Foundation available',
      available: true,
    },
  ];

  return (
    <>
      {/* Page Heading */}
      <div className="mb-5.25 flex items-start justify-between gap-4 max-[600px]:flex-col">
        <div>
          <div className="mb-1.75 text-[9px] font-bold tracking-[1.3px] text-teal">
            ONCOTWIN / TWIN ENGINE
          </div>

          <h1 className="font-[Manrope] text-[23px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            Digital Twin
          </h1>

          <p className="mt-1.5 text-[10px] text-muted">
            Manage patient-specific computational models and longitudinal data.
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.07)] px-2.5 py-1.5 text-[8px] font-bold text-[#5bd2bd]">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
          Twin Engine
        </span>
      </div>

      {/* Prototype Banner */}
      <div className="mb-4.25 flex items-center gap-2.5 rounded-[11px] border border-[rgba(55,190,174,0.16)] bg-[rgba(55,190,174,0.055)] px-3.5 py-3 text-[10px] leading-[1.6] text-[#a9c3c8]">
        <ShieldCheck size={17} className="shrink-0 text-teal" />

        <span>
          <strong className="font-bold text-[#5bd2bd]">
            Research prototype.
          </strong>{' '}
          Digital Twin infrastructure is connected to the backend. Predictive
          and molecular modelling capabilities are under development.
        </span>
      </div>

      {/* Patient Selection */}
      <section className={`${panelClass} mb-5`}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-[Manrope] text-xs font-bold text-[#e7f1f2]">
              Select patient
            </h3>

            <p className="mt-1.25 text-[9px] text-[#829aa4]">
              Choose a synchronized patient to access their Digital Twin.
            </p>
          </div>

          <Fingerprint size={19} className="shrink-0 text-teal" />
        </div>

        <div className="relative w-full max-w-90">
          <select
            id="digital-twin-patient"
            name="digitalTwinPatient"
            value={selectedPatientId}
            onChange={event =>
              setSelectedPatientId(event.target.value)
            }
            className="h-10 w-full cursor-pointer appearance-none rounded-[9px] border border-[rgba(148,188,197,0.13)] bg-[rgba(6,16,25,0.4)] pl-4 pr-10 text-[10px] text-[#c2d1d5] outline-none transition-colors focus:border-[rgba(55,190,174,0.4)] [&>option]:bg-[#142432] [&>option]:text-[#e7f1f2]"
          >
            <option value="">Choose a patient</option>

            {patients.map(patient => (
              <option
                key={patient.patientId}
                value={patient.patientId}
              >
                {patient.patientId} — {patient.name}
              </option>
            ))}
          </select>

          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#94bcc5]"
          />
        </div>

        {selectedPatient && (
          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/8 pt-4 min-[800px]:grid-cols-4">
            <div>
              <span className="block text-[8px] font-semibold uppercase tracking-[1px] text-[#78919c]">
                Patient
              </span>

              <strong className="mt-1.5 block text-[10px] font-bold text-[#e7f1f2]">
                {selectedPatient.name}
              </strong>
            </div>

            <div>
              <span className="block text-[8px] font-semibold uppercase tracking-[1px] text-[#78919c]">
                Cancer type
              </span>

              <strong className="mt-1.5 block text-[10px] font-bold text-[#e7f1f2]">
                {selectedPatient.cancer}
              </strong>
            </div>

            <div>
              <span className="block text-[8px] font-semibold uppercase tracking-[1px] text-[#78919c]">
                Clinical stage
              </span>

              <strong className="mt-1.5 block text-[10px] font-bold text-[#e7f1f2]">
                {selectedPatient.stage}
              </strong>
            </div>

            <div>
              <span className="block text-[8px] font-semibold uppercase tracking-[1px] text-[#78919c]">
                Twin synchronization
              </span>

              <div className="mt-1.5 flex items-center gap-1.5">
                <CheckCircle2 size={12} className="text-teal" />

                <strong className="text-[10px] font-bold capitalize text-[#5bd2bd]">
                  {selectedPatient.twinSyncStatus}
                </strong>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Loading State */}
      {loading && (
        <div className={`${panelClass} mb-4 flex items-center gap-3`}>
          <RefreshCw
            size={17}
            className="animate-spin text-teal"
          />

          <span className="text-[10px] text-[#a9c3c8]">
            Retrieving patient Digital Twin...
          </span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-4 flex items-center gap-2.5 rounded-[11px] border border-red-400/20 bg-red-400/5 px-3.5 py-3 text-[10px] leading-[1.6] text-red-300">
          <ShieldCheck size={17} className="shrink-0" />
          {error}
        </div>
      )}

      {/* Success State */}
      {message && (
        <div className="mb-4 flex items-center gap-2.5 rounded-[11px] border border-[rgba(55,190,174,0.16)] bg-[rgba(55,190,174,0.055)] px-3.5 py-3 text-[10px] leading-[1.6] text-[#5bd2bd]">
          <CheckCircle2 size={17} className="shrink-0" />
          {message}
        </div>
      )}

      {/* Create Digital Twin */}
      {selectedPatient &&
        !loading &&
        !twin &&
        !error &&
        selectedPatient.twinSyncStatus === 'synced' && (
          <section className={`${panelClass} mb-5 text-center`}>
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(55,190,174,0.2)] bg-[rgba(55,190,174,0.09)] text-teal">
              <Workflow size={22} />
            </div>

            <h2 className="mt-3 font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
              No Digital Twin found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-[9px] leading-[1.7] text-[#829aa4]">
              Initialize a patient-specific Digital Twin for{' '}
              {selectedPatient.name}. This will create the computational
              model in the Twin Engine.
            </p>

            <button
              type="button"
              onClick={handleCreateTwin}
              disabled={creating}
              className="mt-4 inline-flex items-center gap-1.75 rounded-[9px] border border-[rgba(55,190,174,0.2)] bg-linear-to-br from-[#31bba9] to-[#238f89] px-4 py-2.5 text-[10px] font-bold text-[#06221f] shadow-[0_4px_14px_rgba(35,180,160,0.15)] transition-all duration-200 hover:-translate-y-px hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {creating ? (
                <RefreshCw size={15} className="animate-spin" />
              ) : (
                <Plus size={16} />
              )}

              {creating ? 'Creating...' : 'Create Digital Twin'}
            </button>
          </section>
        )}

      {/* Digital Twin Overview */}
      {twin && (
        <>
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
                Digital Twin overview
              </h2>

              <p className="mt-1 text-[9px] text-[#829aa4]">
                Core information retrieved from the Twin Engine.
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] px-2.5 py-1.5 text-[8px] font-bold capitalize text-[#5bd2bd]">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {twin.twin_status}
            </span>
          </div>

          {/* Twin Statistics */}
          <div className="mb-4.25 grid grid-cols-2 gap-3.25 min-[650px]:grid-cols-4">
            <article className={statCardClass}>
              <div className="flex items-center justify-between gap-2 text-[9px] text-[#92a8b2]">
                <span>Twin version</span>
                <Database size={16} className="shrink-0 text-teal" />
              </div>

              <div className="mt-3 font-[Manrope] text-[24px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
                v{twin.current_version}
              </div>

              <p className="mt-1 text-[8px] text-[#78919c]">
                Current model version
              </p>
            </article>

            <article className={statCardClass}>
              <div className="flex items-center justify-between gap-2 text-[9px] text-[#92a8b2]">
                <span>Twin status</span>
                <Activity size={16} className="shrink-0 text-teal" />
              </div>

              <div className="mt-3 font-[Manrope] text-[17px] font-extrabold capitalize text-[#5bd2bd]">
                {twin.twin_status}
              </div>

              <p className="mt-1 text-[8px] text-[#78919c]">
                Lifecycle status
              </p>
            </article>

            <article className={statCardClass}>
              <div className="flex items-center justify-between gap-2 text-[9px] text-[#92a8b2]">
                <span>Created</span>
                <CalendarDays size={16} className="shrink-0 text-teal" />
              </div>

              <div className="mt-3 font-[Manrope] text-[15px] font-extrabold text-[#e7f1f2]">
                {new Date(twin.created_at).toLocaleDateString()}
              </div>

              <p className="mt-1 text-[8px] text-[#78919c]">
                {new Date(twin.created_at).toLocaleTimeString()}
              </p>
            </article>

            <article className={statCardClass}>
              <div className="flex items-center justify-between gap-2 text-[9px] text-[#92a8b2]">
                <span>Last updated</span>
                <Clock3 size={16} className="shrink-0 text-teal" />
              </div>

              <div className="mt-3 font-[Manrope] text-[15px] font-extrabold text-[#e7f1f2]">
                {new Date(twin.updated_at).toLocaleDateString()}
              </div>

              <p className="mt-1 text-[8px] text-[#78919c]">
                {new Date(twin.updated_at).toLocaleTimeString()}
              </p>
            </article>
          </div>

          {/* Twin Identity */}
          <section className={`${panelClass} mb-5`}>
            <div className="mb-3 flex items-center gap-2">
              <Fingerprint size={17} className="text-teal" />

              <h3 className="font-[Manrope] text-xs font-bold text-[#e7f1f2]">
                Twin identification
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 min-[800px]:grid-cols-2">
              <div>
                <span className="block text-[8px] font-bold uppercase tracking-[1px] text-[#78919c]">
                  Digital Twin ID
                </span>

                <p className="mt-2 break-all font-mono text-[10px] leading-[1.7] text-[#c2d1d5]">
                  {twin.id}
                </p>
              </div>

              <div>
                <span className="block text-[8px] font-bold uppercase tracking-[1px] text-[#78919c]">
                  Current State ID
                </span>

                <p className="mt-2 break-all font-mono text-[10px] leading-[1.7] text-[#c2d1d5]">
                  {twin.current_state_id ?? 'Not available'}
                </p>
              </div>
            </div>
          </section>

          <ComputationPanel
            loading={computationLoading}
            error={computationError}
            onRun={handleRunComputation}
          />

          {computation && (
            <ComputationResults computation={computation} />
          )}

          <ClinicalStatePanel
            currentState={currentState}
            loading={stateLoading}
            error={stateError}
          />

          <ClinicalObservationsPanel
            observations={observations}
            loading={observationLoading}
            error={observationError}
          />

          <PatientTimeline
            timeline={timeline}
            loading={timelineLoading}
            error={timelineError}
          />

          <StateVersionHistory stateHistory={stateHistory} />

          {/* Twin Engine Components */}
          <div className="mb-3.5">
            <h2 className="font-[Manrope] text-[14px] font-extrabold text-[#e7f1f2]">
              Twin Engine components
            </h2>

            <p className="mt-1 text-[9px] text-[#829aa4]">
              Data capabilities and integration foundations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 min-[650px]:grid-cols-2 min-[1100px]:grid-cols-3">
            {components.map(item => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`${panelClass} transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(55,190,174,0.22)]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[rgba(55,190,174,0.15)] bg-[rgba(55,190,174,0.07)] text-teal">
                      <Icon size={18} />
                    </div>

                    <span
                      className={`rounded-full border px-2 py-1 text-[8px] font-bold ${
                        item.available
                          ? 'border-[rgba(55,190,174,0.17)] bg-[rgba(55,190,174,0.08)] text-[#5bd2bd]'
                          : 'border-white/8 bg-white/5 text-[#829aa4]'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-[Manrope] text-[11px] font-bold text-[#e7f1f2]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[9px] leading-[1.7] text-[#829aa4]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* Empty State */}
      {!selectedPatientId && (
        <section className={`${panelClass} py-9 text-center`}>
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(55,190,174,0.15)] bg-[rgba(55,190,174,0.07)] text-teal">
            <Fingerprint size={22} />
          </div>

          <h3 className="mt-3 font-[Manrope] text-[12px] font-bold text-[#e7f1f2]">
            Select a patient to begin
          </h3>

          <p className="mx-auto mt-1.5 max-w-sm text-[9px] leading-[1.7] text-[#829aa4]">
            Choose a patient above to retrieve their existing Digital Twin
            or initialize a new computational model.
          </p>
        </section>
      )}
    </>
  );
}
