import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import StatCard from '@/components/dashboard/StatCard';
import { KPI_STAT_ICONS } from '@/constants/analytics';
import type { AnalyticsStat } from '@/types';

interface Props {
  stats: AnalyticsStat[];
  isLoading: boolean;
}

const LoadingSkeleton = () => (
  <Card>
    <CardHeader className='pb-2'>
      <Skeleton className='h-4 w-32' />
    </CardHeader>
    <CardContent>
      <Skeleton className='h-8 w-20' />
      <Skeleton className='mt-2 h-3 w-28' />
    </CardContent>
  </Card>
);

const KpiStatsGrid = ({ stats, isLoading }: Props) => (
  <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
    {isLoading
      ? Array.from({ length: 6 }).map((_item, index) => (
          <LoadingSkeleton key={index} />
        ))
      : stats.map((stat, index) => {
          const Icon = KPI_STAT_ICONS[index];

          return (
            <StatCard
              key={stat.label}
              stat={stat}
              icon={<Icon className='h-4 w-4' />}
              index={index}
            />
          );
        })}
  </div>
);

export default KpiStatsGrid;
