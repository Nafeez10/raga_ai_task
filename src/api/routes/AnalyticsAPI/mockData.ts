import type { AnalyticsStat, ChartDataPoint, DepartmentStat } from '@/types';

export const ANALYTICS_STATS: AnalyticsStat[] = [
  { label: 'Total Patients', value: 1284, change: 12.5, changeType: 'increase' },
  { label: 'Active Cases', value: 342, change: 4.2, changeType: 'increase' },
  { label: 'Appointments Today', value: 87, change: 3.1, changeType: 'decrease' },
  { label: 'Discharged This Month', value: 198, change: 8.7, changeType: 'increase' },
  { label: 'Critical Cases', value: 24, change: 2.0, changeType: 'decrease' },
  { label: 'Avg Recovery Days', value: 7.3, change: 0.5, changeType: 'decrease', unit: 'days' },
];

export const CHART_DATA: ChartDataPoint[] = [
  { month: 'Nov', patients: 820, appointments: 640, discharged: 120 },
  { month: 'Dec', patients: 890, appointments: 710, discharged: 145 },
  { month: 'Jan', patients: 950, appointments: 760, discharged: 158 },
  { month: 'Feb', patients: 1020, appointments: 810, discharged: 172 },
  { month: 'Mar', patients: 1140, appointments: 870, discharged: 185 },
  { month: 'Apr', patients: 1284, appointments: 940, discharged: 198 },
];

export const DEPARTMENT_STATS: DepartmentStat[] = [
  { department: 'Cardiology', count: 287, percentage: 22.3 },
  { department: 'General Medicine', count: 243, percentage: 18.9 },
  { department: 'Orthopedics', count: 198, percentage: 15.4 },
  { department: 'Neurology', count: 167, percentage: 13.0 },
  { department: 'Oncology', count: 142, percentage: 11.1 },
  { department: 'Pediatrics', count: 124, percentage: 9.7 },
  { department: 'Surgery', count: 89, percentage: 6.9 },
  { department: 'Emergency', count: 34, percentage: 2.7 },
];
