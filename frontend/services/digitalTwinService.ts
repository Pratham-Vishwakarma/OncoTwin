
import API_BASE_URL from './api';

export type DigitalTwin = {
  id: string;
  patient_id: string;
  twin_status: string;
  current_state_id: string | null;
  current_version: number;
  configuration: Record<string, unknown>;
  created_at: string;
  updated_at: string;
};

export type TwinState = {
  id: string;
  twin_id: string;
  version: number;
  state_type: string;
  state_data: Record<string, unknown>;
  previous_state_id: string | null;
  created_at: string;
  is_current: boolean;
};

export async function getPatientTwin(
  patientId: string
): Promise<DigitalTwin> {
  const response = await fetch(
    `${API_BASE_URL}/digital-twins/patient/${patientId}`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to fetch Digital Twin: ${response.status}`
    );
  }

  return response.json();
}

export async function createPatientTwin(
  patientId: string
): Promise<DigitalTwin> {
  const response = await fetch(
    `${API_BASE_URL}/digital-twins/patient/${patientId}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to create Digital Twin: ${response.status}`
    );
  }

  return response.json();
}

export async function getPatientTwinStateHistory(
  patientId: string
): Promise<TwinState[]> {
  const response = await fetch(
    `${API_BASE_URL}/digital-twins/patient/${patientId}/states`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to fetch Twin State History: ${response.status}`
    );
  }

  return response.json();
}

export async function getPatientCurrentTwinState(
  patientId: string
): Promise<TwinState> {
  const response = await fetch(
    `${API_BASE_URL}/digital-twins/patient/${patientId}/states/current`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to fetch Current Twin State: ${response.status}`
    );
  }

  return response.json();
}
