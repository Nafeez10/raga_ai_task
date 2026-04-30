import { useState } from 'react';
import { Calendar, Phone, User } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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

const PatientGridCard = ({ patient }: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        className="cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
        onClick={() => setOpen(true)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                  {getInitials(patient.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm leading-tight">{patient.name}</p>
                <p className="text-xs text-muted-foreground">
                  {patient.age}y · {patient.gender} · {patient.bloodGroup}
                </p>
              </div>
            </div>
            <span
              className={cn(
                'shrink-0 inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
                STATUS_COLORS[patient.status],
              )}
            >
              {patient.status}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="rounded-md bg-muted/50 px-3 py-2 text-xs">
            <span className="font-medium">{patient.condition}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <User className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{patient.doctor}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>Admitted {formatDate(patient.admittedDate)}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{patient.phone}</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-muted-foreground">{patient.department}</span>
          </div>
        </CardContent>
      </Card>

      <PatientDetailDialog patient={patient} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default PatientGridCard;
