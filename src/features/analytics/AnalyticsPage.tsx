import { lazy, Suspense } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import KpiStatsGrid from '@/components/analytics/KpiStatsGrid';
import DepartmentBarList from '@/components/analytics/DepartmentBarList';
import ChartSkeleton from '@/components/analytics/ChartSkeleton';
import { useAnalyticsStats, useChartData, useDepartmentStats } from '@/api/routes/AnalyticsAPI';

const PatientVolumeChart = lazy(() => import('@/components/analytics/PatientVolumeChart'));
const DischargeBarChart = lazy(() => import('@/components/analytics/DischargeBarChart'));
const DepartmentPieChart = lazy(() => import('@/components/analytics/DepartmentPieChart'));

const AnalyticsPage = () => {
  const { stats, isLoading: statsLoading } = useAnalyticsStats();
  const { chartData, isLoading: chartLoading } = useChartData();
  const { departmentStats, isLoading: deptLoading } = useDepartmentStats();

  return (
    <div className='space-y-6 animate-fade-in-up'>
      <div>
        <h1 className='text-2xl font-bold tracking-tight'>Analytics</h1>
        <p className='text-sm text-muted-foreground'>Platform-wide metrics and trends</p>
      </div>

      <KpiStatsGrid stats={stats} isLoading={statsLoading} />

      <Tabs defaultValue='trends'>
        <TabsList>
          <TabsTrigger value='trends'>Trends</TabsTrigger>
          <TabsTrigger value='departments'>Departments</TabsTrigger>
        </TabsList>

        <TabsContent value='trends' className='mt-4 space-y-4'>
          <Suspense fallback={<ChartSkeleton height={280} />}>
            <PatientVolumeChart data={chartData} isLoading={chartLoading} />
          </Suspense>
          <Suspense fallback={<ChartSkeleton height={200} />}>
            <DischargeBarChart data={chartData} isLoading={chartLoading} />
          </Suspense>
        </TabsContent>

        <TabsContent value='departments' className='mt-4'>
          <div className='grid gap-4 lg:grid-cols-2'>
            <Suspense fallback={<ChartSkeleton height={280} />}>
              <DepartmentPieChart data={departmentStats} isLoading={deptLoading} />
            </Suspense>
            <DepartmentBarList data={departmentStats} isLoading={deptLoading} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsPage;
