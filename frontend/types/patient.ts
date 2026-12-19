export type Patient = {
  patientId: string; // Primary Key (PK)
  name: string;
  age: number;
  dateOfBirth: string | null;
  sex: string;
  cancer: string;
  stage: string;
  er: string;
  pr: string;
  her2: string;
  status: string;
  twinEnginePatientId: string | null;
  twinSyncStatus: 'synced' | 'failed' | 'pending';
  updated: string;
};