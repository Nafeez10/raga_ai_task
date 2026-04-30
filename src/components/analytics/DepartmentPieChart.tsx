import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { PIE_COLORS, CHART_TOOLTIP_STYLE } from '@/constants/analytics';
import type { DepartmentStat } from '@/types';

interface Props {
  data: DepartmentStat[];
  isLoading: boolean;
}

const DepartmentPieChart = ({ data, isLoading }: Props) => (
  <Card>
    <CardHeader>
      <CardTitle className="text-base">Patient Distribution by Department</CardTitle>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="department"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={false}
              labelLine={false}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </CardContent>
  </Card>
);

export default DepartmentPieChart;
