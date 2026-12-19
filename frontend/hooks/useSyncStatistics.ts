import { useCallback, useEffect, useState } from 'react';
import {
  getSyncStatistics,
  type SyncStatistics,
} from '@/services/syncService';

export function useSyncStatistics() {
  const [statistics, setStatistics] = useState<SyncStatistics>({
    total: 0,
    synced: 0,
    failed: 0,
    pending: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStatistics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getSyncStatistics();
      setStatistics(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load synchronization statistics'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchStatistics();
  }, [fetchStatistics]);

  return {
    statistics,
    loading,
    error,
    refreshStatistics: fetchStatistics,
  };
}