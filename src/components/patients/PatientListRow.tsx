import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { formatDate } from '@/utils/date';
import { getInitials } from '@/utils/user';
import { STATUS_COLORS } from '@/constants/patients';
import PatientDetailDialog from './PatientDetailDialog';
import type { Patient } from '@/types';

interface Props {
  patient: Patient;
}

const PatientListRow = ({ patient }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="flex cursor-pointer items-center gap-4 rounded-lg border bg-card p-3 transition-colors hover:bg-muted/50"
        onClick={() => setOpen(true)}
      >
        <Avatar className="h-9 w-9 shrink-0">
          <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
            {getInitials(patient.name)}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1 grid grid-cols-2 gap-x-4 gap-y-0.5 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <p className="text-sm font-medium truncate">{patient.name}</p>
            <p className="text-xs text-muted-foreground">
              {patient.age}y · {patient.gender}
            </p>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium truncate">{patient.condition}</p>
            <p className="text-xs text-muted-foreground">{patient.department}</p>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-muted-foreground truncate">{patient.doctor}</p>
            <p className="text-xs text-muted-foreground">
              {formatDate(patient.admittedDate)}
            </p>
          </div>
          <div className="flex items-center">
            <span
              className={cn(
                'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
                STATUS_COLORS[patient.status],
              )}
            >
              {patient.status}
            </span>
          </div>
        </div>

        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
      </div>

      <PatientDetailDialog patient={patient} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default PatientListRow;
