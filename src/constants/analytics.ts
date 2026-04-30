import {
  Activity,
  AlertCircle,
  Calendar,
  Clock,
  Heart,
  Users,
  type LucideIcon,
} from 'lucide-react';

export const PIE_COLORS: string[] = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ef4444',
  '#06b6d4',
  '#84cc16',
  '#f97316',
];

export const CHART_TOOLTIP_STYLE: React.CSSProperties = {
  background: 'hsl(var(--background))',
  border: '1px solid hsl(var(--border))',
  borderRadius: '8px',
  fontSize: '12px',
};

export const KPI_STAT_ICONS: LucideIcon[] = [
  Users,
  Activity,
  Calendar,
  Heart,
  AlertCircle,
  Clock,
];
