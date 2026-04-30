import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { CHART_TOOLTIP_STYLE } from '@/constants/analytics';
import type { ChartDataPoint } from '@/types';

interface Props {
  data: ChartDataPoint[];
  isLoading: boolean;
}

const PatientVolumeChart = ({ data, isLoading }: Props) => (
  <Card>
    <CardHeader>
      <CardTitle className="text-base">Patient Volume (6 months)</CardTitle>
      <CardDescription>Total patients, appointments and discharges over time</CardDescription>
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="gradPatients" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradAppointments" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <Area
              type="monotone"
              dataKey="patients"
              stroke="#3b82f6"
              fill="url(#gradPatients)"
              strokeWidth={2}
              name="Total Patients"
            />
            <Area
              type="monotone"
              dataKey="appointments"
              stroke="#10b981"
              fill="url(#gradAppointments)"
              strokeWidth={2}
              name="Appointments"
            />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </CardContent>
  </Card>
);

export default PatientVolumeChart;
