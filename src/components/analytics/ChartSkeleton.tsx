import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const BAR_HEIGHTS = [55, 80, 45, 90, 65, 75, 50, 85, 70, 60, 88, 72];

interface Props {
  height?: number;
}

const ChartSkeleton = ({ height = 280 }: Props) => (
  <Card>
    <CardHeader className="space-y-1.5 pb-2">
      <Skeleton className="h-4 w-44" />
      <Skeleton className="h-3 w-60" />
    </CardHeader>
    <CardContent>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {BAR_HEIGHTS.map((h, i) => (
          <Skeleton
            key={i}
            className="flex-1 rounded-t-sm"
            style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
    </CardContent>
  </Card>
);

export default ChartSkeleton;
