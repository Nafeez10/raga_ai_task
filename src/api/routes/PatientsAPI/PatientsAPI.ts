import useSWR from 'swr';
import { MOCK_PATIENTS } from './mockData';
import type { PatientFilters, PatientsResponse } from './types';
import type { Patient } from '@/types';

const fetchPatients = async (filters: PatientFilters): Promise<PatientsResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 300));

  let results = [...MOCK_PATIENTS];

  if (filters.search) {
    const searchQuery = filters.search.toLowerCase();
    results = results.filter(
      (patient) =>
        patient.name.toLowerCase().includes(searchQuery) ||
        patient.condition.toLowerCase().includes(searchQuery) ||
        patient.doctor.toLowerCase().includes(searchQuery),
    );
  }

  if (filters.status && filters.status !== 'All') {
    results = results.filter((patient) => patient.status === filters.status);
  }

  if (filters.department && filters.department !== 'All') {
    results = results.filter((patient) => patient.department === filters.department);
  }

  return { patients: results, total: results.length };
};

const fetchPatientById = async (id: string): Promise<Patient> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const patient = MOCK_PATIENTS.find((p) => p.id === id);
  if (!patient) throw new Error('Patient not found');
  return patient;
};

export const usePatients = (filters: PatientFilters = {}) => {
  const cacheKey = JSON.stringify(['patients', filters]);
  const { data, error, isLoading, mutate } = useSWR(cacheKey, () => fetchPatients(filters));
  return {
    patients: data?.patients ?? [],
    total: data?.total ?? 0,
    error,
    isLoading,
    mutate,
  };
};

export const usePatient = (id: string | null) => {
  const { data, error, isLoading } = useSWR(id ? `patient/${id}` : null, () =>
    fetchPatientById(id!),
  );
  return { patient: data ?? null, error, isLoading };
};
