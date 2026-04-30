import type { PatientStatus } from '@/types';

export const STATUS_COLORS: Record<PatientStatus, string> = {
  Active: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Discharged: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  Stable: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
};

export const DEPARTMENTS = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Oncology',
  'Pediatrics',
  'Emergency',
  'General Medicine',
  'Surgery',
];
