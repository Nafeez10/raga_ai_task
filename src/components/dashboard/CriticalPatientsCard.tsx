import { Link } from 'react-router-dom';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { STATUS_COLORS } from '@/constants/patients';
import type { Patient } from '@/types';

interface Props {
  patients: Patient[];
  isLoading: boolean;
}

const CriticalPatientsCard = ({ patients, isLoading }: Props) => (
  <Card>
    <CardHeader className='flex flex-row items-center justify-between pb-3'>
      <CardTitle className='text-base'>Critical Patients</CardTitle>
      <Link to='/patients?status=Critical'>
        <Button variant='ghost' size='sm' className='text-xs'>
          View all
        </Button>
      </Link>
    </CardHeader>

    <CardContent className='space-y-3'>
      {isLoading ? (
        Array.from({ length: 3 }).map((_item, index) => (
          <Skeleton key={index} className='h-14 w-full' />
        ))
      ) : patients.length === 0 ? (
        <p className='py-4 text-center text-sm text-muted-foreground'>
          No critical patients
        </p>
      ) : (
        patients.map((patient, index) => (
          <div
            key={patient.id}
            className='flex animate-fade-in-up items-center justify-between rounded-lg border p-3 transition-all duration-200 hover:border-primary/20 hover:bg-muted/40'
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div>
              <p className='text-sm font-medium'>{patient.name}</p>
              <p className='text-xs text-muted-foreground'>
                {patient.condition} · {patient.department}
              </p>
            </div>

            <span
              className={cn(
                'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium',
                STATUS_COLORS[patient.status],
              )}
            >
              {patient.status}
            </span>
          </div>
        ))
      )}
    </CardContent>
  </Card>
);

export default CriticalPatientsCard;
