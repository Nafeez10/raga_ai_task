import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { PIE_COLORS } from '@/constants/analytics';
import type { DepartmentStat } from '@/types';

interface Props {
  data: DepartmentStat[];
  isLoading: boolean;
}

const DepartmentBarList = ({ data, isLoading }: Props) => (
  <Card>
    <CardHeader>
      <CardTitle className="text-base">Department Breakdown</CardTitle>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {data.map((dept, i) => (
            <div key={dept.department}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">{dept.department}</span>
                <span className="text-muted-foreground">
                  {dept.count} ({dept.percentage}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${dept.percentage}%`,
                    backgroundColor: PIE_COLORS[i % PIE_COLORS.length],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </CardContent>
  </Card>
);

export default DepartmentBarList;
