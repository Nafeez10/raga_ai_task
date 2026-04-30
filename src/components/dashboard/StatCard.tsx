import { TrendingDown, TrendingUp } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { AnalyticsStat } from '@/types';

interface Props {
  stat: AnalyticsStat;
  icon: React.ReactNode;
  index?: number;
}

const StatCard = ({ stat, icon, index = 0 }: Props) => {
  const isIncrease = stat.changeType === 'increase';

  return (
    <Card
      className='animate-fade-in-up transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md'
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>
          {stat.label}
        </CardTitle>
        <div className='text-muted-foreground'>{icon}</div>
      </CardHeader>

      <CardContent>
        <div className='text-2xl font-bold'>
          {stat.value.toLocaleString()}
          {stat.unit && (
            <span className='ml-1 text-sm font-normal text-muted-foreground'>
              {stat.unit}
            </span>
          )}
        </div>

        <div
          className={cn(
            'mt-1 flex items-center gap-1 text-xs',
            isIncrease
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400',
          )}
        >
          {isIncrease ? (
            <TrendingUp className='h-3 w-3' />
          ) : (
            <TrendingDown className='h-3 w-3' />
          )}
          {stat.change}% from last month
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
