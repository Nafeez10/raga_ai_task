import { useState } from 'react';
import type { PatientViewMode } from '@/types';

interface PatientFiltersState {
  search: string;
  status: string;
  department: string;
  viewMode: PatientViewMode;
}

interface PatientFiltersActions {
  setSearch: (value: string) => void;
  setStatus: (value: string) => void;
  setDepartment: (value: string) => void;
  setViewMode: (value: PatientViewMode) => void;
}

export const usePatientFilters = (): PatientFiltersState & PatientFiltersActions => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [department, setDepartment] = useState('All');
  const [viewMode, setViewMode] = useState<PatientViewMode>('grid');

  return { search, status, department, viewMode, setSearch, setStatus, setDepartment, setViewMode };
};
