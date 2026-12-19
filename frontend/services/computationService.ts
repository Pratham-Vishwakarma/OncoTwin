
import API_BASE_URL from './api';

export type ComputationResult = {
  twin_id: string;
  computation_status: string;

  input_summary: {
    observations: number;
    timeline_events: number;
  };

  features: {
    twin_id: string;
    current_state: Record<string, unknown> | null;
    biomarkers: Array<{
      name: string;
      value: unknown;
      unit: string | null;
      observed_at: string;
      verification_status: string;
    }>;
    measurements: Array<{
      name: string;
      value: unknown;
      unit: string | null;
      observed_at: string;
      verification_status: string;
    }>;
    data_quality: {
      total_observations: number;
      unverified_observations: number;
      issues: Array<{
        observation: string;
        issue: string;
        status: string;
      }>;
    };
    timeline_events: Array<Record<string, unknown>>;
  };

  analysis: {
    analysis_timestamp: string;

    biomarker_analysis: {
      total_biomarkers: number;
      results: Array<Record<string, unknown>>;
    };

    measurement_analysis: {
      total_measurements: number;
      results: Array<Record<string, unknown>>;
    };

    data_quality_analysis: {
      total_observations: number;
      verified_observations: number;
      unverified_observations: number;
      status: string;
      issues: Array<Record<string, unknown>>;
    };

    timeline_analysis: {
      total_events: number;
      event_types: string[];
    };

    interpretation: string;
  };
};

export async function computePatientTwin(
  patientId: string
): Promise<ComputationResult> {
  const response = await fetch(
    `${API_BASE_URL}/computations/patient/${patientId}`,
    {
      method: 'POST',
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      error?.detail || `Failed to compute Digital Twin: ${response.status}`
    );
  }

  return response.json();
}
