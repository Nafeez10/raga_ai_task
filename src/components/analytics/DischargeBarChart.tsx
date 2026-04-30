import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { CHART_TOOLTIP_STYLE } from '@/constants/analytics';
import type { ChartDataPoint } from '@/types';

interface Props {
  data: ChartDataPoint[];
  isLoading: boolean;
}

const DischargeBarChart = ({ data, isLoading }: Props) => (
  <Card>
    <CardHeader>
      <CardTitle className="text-base">Monthly Discharges</CardTitle>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <Skeleton className="h-48 w-full" />
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <Bar dataKey="discharged" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Discharged" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </CardContent>
  </Card>
);

export default DischargeBarChart;
