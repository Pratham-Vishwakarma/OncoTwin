import { useCallback, useEffect, useState } from 'react';
import { getPatients } from '@/services/patientService';
import type { Patient } from '@/types/patient';

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPatients = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getPatients();
      setPatients(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load patients'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchPatients();
  }, [fetchPatients]);

  return {
    patients,
    setPatients,
    loading,
    error,
    refreshPatients: fetchPatients,
  };
}