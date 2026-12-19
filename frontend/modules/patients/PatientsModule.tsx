
'use client';

import { useEffect } from 'react';
import type { Patient } from '@/types/patient';
import { ArrowLeft, ShieldCheck, UserPlus } from 'lucide-react';

import PatientProfile from '@/components/patients/PatientProfile';
import PatientStats from '@/components/patients/PatientStats';
import PatientTable from '@/components/patients/PatientTable';

import { useSyncStatistics } from '@/hooks/useSyncStatistics';

type PatientsModuleProps = {
  patients: Patient[];
  filteredPatients: Patient[];
  selectedPatient: Patient | null;
  stageFilter: string;
  statusFilter: string;
  onStageFilterChange: (value: string) => void;
  onStatusFilterChange: (value: string) => void;
  onSelectPatient: (patient: Patient | null) => void;
  onAddPatient: () => void;
  onEditPatient: (patient: Patient) => void;
  onDeletePatient: (patient: Patient) => void;
};

export default function PatientsModule({
  patients,
  filteredPatients,
  selectedPatient,
  stageFilter,
  statusFilter,
  onStageFilterChange,
  onStatusFilterChange,
  onSelectPatient,
  onAddPatient,
  onEditPatient,
  onDeletePatient
}: PatientsModuleProps) {
  const {
    statistics,
    loading: syncStatsLoading,
    refreshStatistics,
  } = useSyncStatistics();

  useEffect(() => {
    void refreshStatistics();
  }, [patients, refreshStatistics]);

  return (
    <>
      {/* Page Heading */}
      <div className="mb-5.25 flex items-start justify-between gap-4 max-[600px]:flex-col">
        <div>
          <div className="mb-1.75 text-[9px] font-bold tracking-[1.3px] text-teal">
            ONCOLOGY WORKSPACE / PATIENT DIRECTORY
          </div>

          <h1 className="font-[Manrope] text-[23px] font-extrabold tracking-[-0.7px] text-[#e7f1f2]">
            {selectedPatient ? 'Patient profile' : 'Patient management'}
          </h1>

          <p className="mt-1.5 text-[10px] text-muted">
            {selectedPatient
              ? 'Synthetic demonstration patient record.'
              : 'Browse, search and manage synthetic breast cancer patient profiles.'}
          </p>
        </div>

        {/* Heading Action */}
        <div className="flex shrink-0 items-center gap-2">
          {selectedPatient ? (
            <button
              type="button"
              onClick={() => onSelectPatient(null)}
              className="inline-flex items-center gap-1.75 rounded-[9px] border border-white/10 bg-white/5 px-3.25 py-2.25 text-[10px] font-semibold text-[#c2d1d5] transition-all duration-200 hover:border-[rgba(55,190,174,0.25)] hover:bg-[rgba(55,190,174,0.07)] hover:text-[#5bd2bd]"
            >
              <ArrowLeft size={15} />
              Back to directory
            </button>
          ) : (
            <button
              type="button"
              onClick={onAddPatient}
              className="inline-flex items-center gap-1.75 rounded-[9px] border border-[rgba(55,190,174,0.2)] bg-linear-to-br from-[#31bba9] to-[#238f89] px-3.25 py-2.25 text-[10px] font-bold text-[#06221f] shadow-[0_4px_14px_rgba(35,180,160,0.15)] transition-all duration-200 hover:-translate-y-px hover:brightness-110"
            >
              <UserPlus size={16} />
              Register patient
            </button>
          )}
        </div>
      </div>

      {/* Demo Banner */}
      <div className="mb-4.25 flex items-center gap-2.5 rounded-[11px] border border-[rgba(55,190,174,0.16)] bg-[rgba(55,190,174,0.055)] px-3.5 py-3 text-[10px] leading-[1.6] text-[#a9c3c8]">
        <ShieldCheck size={17} className="shrink-0 text-teal" />

        <span>
          <strong className="font-bold text-[#5bd2bd]">
            Backend connected.
          </strong>{' '}
          Patient records are stored in the Main Backend and synchronized with the Twin Engine.
          Use synthetic data for this demonstration.
        </span>
      </div>

      {/* Patient Content */}
      {selectedPatient ? (
        <PatientProfile 
        patient={selectedPatient}
        onEdit={() => onEditPatient(selectedPatient)} 
        onDelete={() => onDeletePatient(selectedPatient)}
      />
      ) : (
        <>
          <PatientStats
            statistics={statistics}
            loading={syncStatsLoading}
          />

          <PatientTable
            patients={patients}
            filteredPatients={filteredPatients}
            stageFilter={stageFilter}
            statusFilter={statusFilter}
            onStageFilterChange={onStageFilterChange}
            onStatusFilterChange={onStatusFilterChange}
            onSelectPatient={onSelectPatient}
          />
        </>
      )}
    </>
  );
}
