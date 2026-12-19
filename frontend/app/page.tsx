'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronRight} from 'lucide-react';
import { Patient } from '../types/patient';
import { ClinicalRecord } from '../types/clinicalRecord';
import { clinicalRecords as demoClinicalRecords } from '../data/clinicalRecords';
import AppShell from '@/components/layout/AppShell';
import PatientsModule from '@/modules/patients/PatientsModule';
import OverviewModule from '@/modules/overview/OverviewModule';
import ClinicalRecordsModule from '@/modules/clinical-records/ClinicalRecordsModule';
import PredictionsModule from '@/modules/predictions/PredictionsModule';
import Footer from '@/components/layout/Footer';
import PatientForm, {
  type PatientFormValues,
} from '@/components/patients/PatientForm';
import ClinicalRecordForm, {
  type ClinicalRecordFormValues,
} from '@/components/common/ClinicalRecordForm';
import { usePatients } from '@/hooks/usePatients';
import { 
  createPatient, 
  updatePatient, 
  deletePatient 
} from '@/services/patientService';
import DigitalTwinModule from '@/modules/digital-twin/DigitalTwinModule';

export default function Home() {
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    patients,
    loading: patientsLoading,
    error: patientsError,
    refreshPatients,
  } = usePatients();
  const [records, setRecords] = useState<ClinicalRecord[]>(demoClinicalRecords);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedRecords = localStorage.getItem('oncotwin_records')

    if (savedRecords) {
      setRecords(JSON.parse(savedRecords));
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(
      'oncotwin_records',
      JSON.stringify(records)
    );
  }, [records, isLoaded]);

  const [recordPatient, setRecordPatient] = useState('OT-001');
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [recordForm, setRecordForm] = useState<ClinicalRecordFormValues>({
  recordType: 'Diagnosis',
  title: '',
  recordDate: '',
  details: '',
  });
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All stages');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [showAdd, setShowAdd] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [form, setForm] = useState<PatientFormValues>({
    name: '',
    dateOfBirth: '',
    age: '',
    stage: 'Stage II',
    er: 'Positive',
    pr: 'Positive',
    her2: 'Negative',
    status: 'Under review',
  });

  useEffect(() => {
    if (!form.dateOfBirth) {
      setForm(current => ({ ...current, age: '' }));
      return;
    }

    const birthDate = new Date(`${form.dateOfBirth}T00:00:00`);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayNotReached =
      today.getMonth() < birthDate.getMonth() ||
      (
        today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate()
      );

    if (birthdayNotReached) {
      age--;
    }

    setForm(current => ({
      ...current,
      age: age >= 0 ? String(age) : '',
    }));
  }, [form.dateOfBirth]);

  const selectNav = (label:string) => { 
    setActive(label); 
    setMenuOpen(false); 
    setSelectedPatient(null); 
  };
  const filteredPatients = useMemo(() => {
    return patients.filter(p => {
      const q = query.toLowerCase();

      const matchesSearch =
        p.name.toLowerCase().includes(q) ||
        p.patientId.toLowerCase().includes(q) ||
        p.cancer.toLowerCase().includes(q);

      const matchesStage =
        stageFilter === 'All stages' || p.stage === stageFilter;

      const matchesStatus =
        statusFilter === 'All statuses' || p.status === statusFilter;

      return matchesSearch && matchesStage && matchesStatus;
    });
  }, [patients, query, stageFilter, statusFilter]);

  function editPatient(patient: Patient) {
    setEditingPatient(patient);

    setForm({
      name: patient.name,
      dateOfBirth: patient.dateOfBirth ?? '',
      age: String(patient.age),
      stage: patient.stage,
      er: patient.er,
      pr: patient.pr,
      her2: patient.her2,
      status: patient.status,
    });

    setShowAdd(true);
  }

  async function addPatient(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await createPatient({
        name: form.name.trim(),
        age: Number(form.age),
        date_of_birth: form.dateOfBirth,
        sex: 'Female',
        cancer: 'Breast cancer',
        stage: form.stage,
        er: form.er,
        pr: form.pr,
        her2: form.her2,
        status: form.status,
      });

      await refreshPatients();

      setShowAdd(false);
      setForm({
        name: '',
        dateOfBirth: '',
        age: '',
        stage: 'Stage II',
        er: 'Positive',
        pr: 'Positive',
        her2: 'Negative',
        status: 'Under review',
      });
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Unable to register patient'
      );
    }
  }

  async function savePatientChanges(
    e: React.SyntheticEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!editingPatient) return;

    try {
      await updatePatient(editingPatient.patientId, {
        name: form.name.trim(),
        age: Number(form.age),
        date_of_birth: form.dateOfBirth,
        sex: editingPatient.sex,
        cancer: editingPatient.cancer,
        stage: form.stage,
        er: form.er,
        pr: form.pr,
        her2: form.her2,
        status: form.status,
      });

      await refreshPatients();

      setShowAdd(false);
      setEditingPatient(null);
      setSelectedPatient(null);

      setForm({
        name: '',
        dateOfBirth: '',
        age: '',
        stage: 'Stage II',
        er: 'Positive',
        pr: 'Positive',
        her2: 'Negative',
        status: 'Under review',
      });
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Unable to update patient'
      );
    }
  }

  async function removePatient(patient: Patient) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${patient.name}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await deletePatient(patient.patientId);

      await refreshPatients();

      setSelectedPatient(null);
      setEditingPatient(null);

    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Unable to delete patient'
      );
    }
  }

  function addClinicalRecord(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextRecord: ClinicalRecord = {
      recordId: `CR-${String(records.length + 1).padStart(3, '0')}`,
      patientId: recordPatient,
      recordType: recordForm.recordType,
      title: recordForm.title.trim(),
      recordDate: recordForm.recordDate,
      details: recordForm.details.trim(),
      status: 'Available',
    };

    setRecords(prev => [nextRecord, ...prev]);
    setShowAddRecord(false);

    setRecordForm({
      recordType: 'Diagnosis',
      title: '',
      recordDate: '',
      details: '',
    });
  }
  
  return (
    <>
      <AppShell
        active={active}
        menuOpen={menuOpen}
        patientName={selectedPatient?.name}
        query={query}
        onNavigate={selectNav}
        onMenuClose={() => setMenuOpen(false)}
        onMenuOpen={() => setMenuOpen(true)}
        onQueryChange={(value) => {
          setQuery(value);
          if (active !== 'Patients') {
            setActive('Patients');
          }
        }}
      >
        {patientsLoading && (
          <div className="mb-4 rounded-xl border border-teal/20 bg-teal/5 p-4 text-sm text-muted">
            Loading patients from the backend...
          </div>
        )}

        {patientsError && (
          <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
            Failed to load patients: {patientsError}
            <button
              onClick={() => void refreshPatients()}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}
        {active==='Patients' ? (
          <PatientsModule
            patients={patients}
            filteredPatients={filteredPatients}
            selectedPatient={selectedPatient}
            stageFilter={stageFilter}
            statusFilter={statusFilter}
            onStageFilterChange={setStageFilter}
            onStatusFilterChange={setStatusFilter}
            onSelectPatient={setSelectedPatient}
            onAddPatient={() => setShowAdd(true)}
            onEditPatient={editPatient}
            onDeletePatient={removePatient}
          />
        ) : active==='Overview' ? (
          <OverviewModule
            patients={patients}
            onAddPatient={() => {
              setActive('Patients');
              setShowAdd(true);
            }}
            onViewPatients={() => {
              setActive('Patients');
              setSelectedPatient(null);
            }}
          />
        ) : active === 'AI Predictions' ? (
          <PredictionsModule
            patients={patients}
            selectedPatient={selectedPatient}
            onSelectPatient={setSelectedPatient}
            onViewPatients={() => {
              setActive('Patients');
            }}
          />
        ) : active === 'Clinical Records' ? (
          <ClinicalRecordsModule
            patients={patients}
            records={records}
            recordPatient={recordPatient}
            onRecordPatientChange={setRecordPatient}
            onAddRecord={() => setShowAddRecord(true)}
          />
        ) : active === 'Digital Twin' ? (
          <DigitalTwinModule
            patients={patients}
          />
        ) : (
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 text-[10px] font-bold tracking-[0.2em] text-teal">
                ONCOTWIN / WORKSPACE
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-text">
                {active}
              </h1>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                This module is planned for a later development step. Patient Management
                is the first functional module.
              </p>
            </div>

            <button
              className="inline-flex items-center gap-2 rounded-xl border border-teal/20 bg-teal/10 px-4 py-2.5 text-xs font-semibold text-teal transition hover:bg-teal/20"
              onClick={() => setActive('Patients')}
            >
              Go to Patients
              <ChevronRight size={15} />
            </button>
          </div>
        )}
        <Footer />
      </AppShell>
      {showAddRecord && (
        <ClinicalRecordForm
          form={recordForm}
          onChange={(field, value) =>
            setRecordForm((current) => ({
              ...current,
              [field]: value,
            }))
          }
          onClose={() => setShowAddRecord(false)}
          onSubmit={addClinicalRecord}
        />
      )}
      {showAdd && (
        <PatientForm
          form={form}
          mode={editingPatient ? 'edit' : 'create'}
          onChange={(field, value) =>
            setForm((current) => ({
              ...current,
              [field]: value,
            }))
          }
          onClose={() => {
            setShowAdd(false);
            setEditingPatient(null);
          }}
          onSubmit={editingPatient ? savePatientChanges : addPatient}
        />
      )}
    </>
  );
}
