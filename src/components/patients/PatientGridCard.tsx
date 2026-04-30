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
  index?: number;
}

const PatientGridCard = ({ patient, index = 0 }: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOpenDialog = () => setIsDialogOpen(true);
  const handleCloseDialog = () => setIsDialogOpen(false);

  return (
    <>
      <Card
        className='cursor-pointer animate-fade-in-up transition-all duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg'
        style={{ animationDelay: `${index * 55}ms` }}
        onClick={handleOpenDialog}
      >
        <CardHeader className='pb-3'>
          <div className='flex items-start justify-between gap-2'>

            {/* Avatar + name */}
            <div className='flex items-center gap-3'>
              <Avatar className='h-10 w-10'>
                <AvatarFallback className='bg-primary text-sm font-semibold text-primary-foreground'>
                  {getInitials(patient.name)}
                </AvatarFallback>
              </Avatar>

              <div>
                <p className='text-sm font-semibold leading-tight'>{patient.name}</p>
                <p className='text-xs text-muted-foreground'>
                  {patient.age}y · {patient.gender} · {patient.bloodGroup}
                </p>
              </div>
            </div>

            {/* Status badge */}
            <span
              className={cn(
                'inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-xs font-medium',
                STATUS_COLORS[patient.status],
              )}
            >
              {patient.status}
            </span>

          </div>
        </CardHeader>

        <CardContent className='space-y-2'>
          <div className='rounded-md bg-muted/50 px-3 py-2 text-xs'>
            <span className='font-medium'>{patient.condition}</span>
          </div>

          <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
            <User className='h-3.5 w-3.5 shrink-0' />
            <span className='truncate'>{patient.doctor}</span>
          </div>

          <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
            <Calendar className='h-3.5 w-3.5 shrink-0' />
            <span>Admitted {formatDate(patient.admittedDate)}</span>
          </div>

          <div className='flex items-center gap-1.5 text-xs text-muted-foreground'>
            <Phone className='h-3.5 w-3.5 shrink-0' />
            <span>{patient.phone}</span>
          </div>

          <div className='flex items-center justify-between pt-1'>
            <span className='text-xs text-muted-foreground'>{patient.department}</span>
          </div>
        </CardContent>
      </Card>

      <PatientDetailDialog
        patient={patient}
        open={isDialogOpen}
        onClose={handleCloseDialog}
      />
    </>
  );
};

export default PatientGridCard;
