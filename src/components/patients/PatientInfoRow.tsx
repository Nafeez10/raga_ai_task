import type { ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  label: string;
  value: string;
}

const PatientInfoRow = ({ icon, label, value }: Props) => (
  <div className="flex items-start gap-2.5">
    <div className="mt-0.5 shrink-0 text-primary/70">{icon}</div>
    <div className="min-w-0">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 truncate text-sm font-semibold text-foreground">{value}</p>
    </div>
  </div>
);

export default PatientInfoRow;
