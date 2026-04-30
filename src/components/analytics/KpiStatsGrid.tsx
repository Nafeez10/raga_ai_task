import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import StatCard from "@/components/dashboard/StatCard";
import { KPI_STAT_ICONS } from "@/constants/analytics";
import type { AnalyticsStat } from "@/types";

interface Props {
  stats: AnalyticsStat[];
  isLoading: boolean;
}

const KpiStatsGrid = ({ stats, isLoading }: Props) => {
  const loadingSkeletons = () => {
    return Array.from({ length: 6 }).map((_, i) => (
      <Card key={i}>
        <CardHeader className="pb-2">
          <Skeleton className="h-4 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-20" />
          <Skeleton className="mt-2 h-3 w-28" />
        </CardContent>
      </Card>
    ));
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {isLoading && loadingSkeletons()}

      {!isLoading &&
        stats.map((stat, i) => {
          const Icon = KPI_STAT_ICONS[i];
          return (
            <StatCard
              key={stat.label}
              stat={stat}
              icon={<Icon className="h-4 w-4" />}
            />
          );
        })}
    </div>
  );
};

export default KpiStatsGrid;
