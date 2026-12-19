import API_BASE_URL from './api';

export type TimelineEvent = {
  id: string;
  twin_id: string;
  event_type: string;
  title: string;
  description: string | null;
  occurred_at: string;
  event_data: Record<string, unknown>;
  created_at: string;
};

export type TimelineEventCreate = {
  event_type: string;
  title: string;
  description?: string | null;
  occurred_at: string;
  event_data?: Record<string, unknown>;
};

export async function getPatientTimeline(
  patientId: string
): Promise<TimelineEvent[]> {
  const response = await fetch(
    `${API_BASE_URL}/timeline/patient/${patientId}`,
    {
      method: 'GET',
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to fetch timeline: ${response.status}`
    );
  }

  return response.json();
}

export async function addPatientTimelineEvent(
  patientId: string,
  event: TimelineEventCreate
): Promise<TimelineEvent> {
  const response = await fetch(
    `${API_BASE_URL}/timeline/patient/${patientId}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    }
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Failed to add timeline event: ${response.status}`
    );
  }

  return response.json();
}