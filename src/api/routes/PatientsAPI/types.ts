import type { Patient } from '@/types';

export interface PatientsResponse {
  patients: Patient[];
  total: number;
}

export interface PatientFilters {
  search?: string;
  status?: string;
  department?: string;
}
