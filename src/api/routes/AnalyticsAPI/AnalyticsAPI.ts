import useSWR from 'swr';
import { ANALYTICS_STATS, CHART_DATA, DEPARTMENT_STATS } from './mockData';
import type { AnalyticsStat, ChartDataPoint, DepartmentStat } from '@/types';

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const fetchAnalyticsStats = async (): Promise<AnalyticsStat[]> => {
  await delay(250);
  return ANALYTICS_STATS;
};

const fetchChartData = async (): Promise<ChartDataPoint[]> => {
  await delay(300);
  return CHART_DATA;
};

const fetchDepartmentStats = async (): Promise<DepartmentStat[]> => {
  await delay(200);
  return DEPARTMENT_STATS;
};

export const useAnalyticsStats = () => {
  const { data, error, isLoading } = useSWR('analytics/stats', fetchAnalyticsStats);
  return { stats: data ?? [], error, isLoading };
};

export const useChartData = () => {
  const { data, error, isLoading } = useSWR('analytics/chart', fetchChartData);
  return { chartData: data ?? [], error, isLoading };
};

export const useDepartmentStats = () => {
  const { data, error, isLoading } = useSWR('analytics/departments', fetchDepartmentStats);
  return { departmentStats: data ?? [], error, isLoading };
};
