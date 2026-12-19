
import API_BASE_URL from './api';

export type TwinObservation = {
  id: string;
  twin_id: string;
  observation_type: string;
  observation_name: string;
  value: unknown;
  unit: string | null;
  observed_at: string;
  source: string | null;
  source_document_id: string | null;
  verification_status: string;
  created_at: string;
};

export type TwinObservationCreate = {
  observation_type: string;
  observation_name: string;
  value: unknown;
  unit?: string | null;
  observed_at: string;
  source?: string | null;
  source_document_id?: string | null;
  verification_status?: string;
};

export async function getPatientObservations(
  patientId: string
): Promise<TwinObservation[]> {
  const response = await fetch(
    `${API_BASE_URL}/observations/patient/${patientId}`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail ||
        `Failed to fetch Clinical Observations: ${response.status}`
    );
  }

  return response.json();
}

export async function addPatientObservation(
  patientId: string,
  observation: TwinObservationCreate
): Promise<TwinObservation> {
  const response = await fetch(
    `${API_BASE_URL}/observations/patient/${patientId}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(observation),
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail ||
        `Failed to add Clinical Observation: ${response.status}`
    );
  }

  return response.json();
}
