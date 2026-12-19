import API_BASE_URL from './api';
import type { Patient } from '@/types/patient';

export type CreatePatientData = {
  name: string;
  age: number;
  date_of_birth: string;
  sex: string;
  cancer: string;
  stage: string;
  er: string;
  pr: string;
  her2: string;
  status: string;
};

export async function getPatients(): Promise<Patient[]> {
  const response = await fetch(`${API_BASE_URL}/patients/`, {
    method: 'GET',
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch patients: ${response.status}`);
  }

  return response.json();
}

export async function createPatient(
  patient: CreatePatientData
): Promise<Patient> {
  const response = await fetch(`${API_BASE_URL}/patients/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(patient),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to create patient: ${response.status}`
    );
  }

  return response.json();
}

export async function updatePatient(
  patientId: string,
  patient: CreatePatientData
): Promise<Patient> {
  const response = await fetch(
    `${API_BASE_URL}/patients/${patientId}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(patient),
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to update patient: ${response.status}`
    );
  }

  return response.json();
}

export async function deletePatient(patientId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/patients/${patientId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.detail || 'Unable to delete patient');
  }
}