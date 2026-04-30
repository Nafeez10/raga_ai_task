export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  condition: string;
  status: 'Active' | 'Discharged' | 'Critical' | 'Stable';
  admittedDate: string;
  doctor: string;
  department: string;
  phone: string;
  email: string;
  bloodGroup: string;
  lastVisit: string;
  nextAppointment: string | null;
  notes: string;
}

export interface AnalyticsStat {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
  unit?: string;
}

export interface ChartDataPoint {
  month: string;
  patients: number;
  appointments: number;
  discharged: number;
}

export interface DepartmentStat {
  department: string;
  count: number;
  percentage: number;
}

export type PatientStatus = Patient['status'];
export type PatientViewMode = 'grid' | 'list';
