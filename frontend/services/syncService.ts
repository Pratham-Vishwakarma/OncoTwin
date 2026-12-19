import API_BASE_URL from './api';

export type SyncStatistics = {
  total: number;
  synced: number;
  failed: number;
  pending: number;
};

export async function getSyncStatistics(): Promise<SyncStatistics> {
  const response = await fetch(
    `${API_BASE_URL}/patients/sync/statistics`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch synchronization statistics: ${response.status}`
    );
  }

  return response.json();
}