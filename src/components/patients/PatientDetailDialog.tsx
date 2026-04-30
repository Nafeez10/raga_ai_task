import { Calendar, Droplets, Mail, MapPin, Phone, Stethoscope, User } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { formatDate } from '@/utils/date';
import { getInitials } from '@/utils/user';
import { STATUS_COLORS } from '@/constants/patients';
import PatientInfoRow from './PatientInfoRow';
import type { Patient } from '@/types';

interface Props {
  patient: Patient;
  open: boolean;
  onClose: () => void;
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section = ({ title, children }: SectionProps) => (
  <section className="rounded-lg border bg-muted/40 p-4">
    <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
      {title}
    </p>
    {children}
  </section>
);

const PatientDetailDialog = ({ patient, open, onClose }: Props) => (
  <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
    <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
      <DialogHeader>
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14 shrink-0 ring-2 ring-primary/20">
            <AvatarFallback className="bg-primary text-lg font-bold text-primary-foreground">
              {getInitials(patient.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <DialogTitle className="text-lg leading-tight">{patient.name}</DialogTitle>
            <DialogDescription className="mt-0.5">
              {patient.age} years · {patient.gender} · Blood group: {patient.bloodGroup}
            </DialogDescription>
            <span
              className={cn(
                'mt-2 inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold',
                STATUS_COLORS[patient.status],
              )}
            >
              {patient.status}
            </span>
          </div>
        </div>
      </DialogHeader>

      <div className="space-y-3">
        <Section title="Medical Info">
          <div className="grid grid-cols-2 gap-3">
            <PatientInfoRow icon={<Stethoscope className="h-4 w-4" />} label="Condition" value={patient.condition} />
            <PatientInfoRow icon={<MapPin className="h-4 w-4" />} label="Department" value={patient.department} />
            <PatientInfoRow icon={<User className="h-4 w-4" />} label="Doctor" value={patient.doctor} />
            <PatientInfoRow icon={<Droplets className="h-4 w-4" />} label="Blood Group" value={patient.bloodGroup} />
          </div>
        </Section>

        <Section title="Contact">
          <div className="grid grid-cols-2 gap-3">
            <PatientInfoRow icon={<Phone className="h-4 w-4" />} label="Phone" value={patient.phone} />
            <PatientInfoRow icon={<Mail className="h-4 w-4" />} label="Email" value={patient.email} />
          </div>
        </Section>

        <Section title="Dates">
          <div className="grid grid-cols-2 gap-3">
            <PatientInfoRow icon={<Calendar className="h-4 w-4" />} label="Admitted" value={formatDate(patient.admittedDate)} />
            <PatientInfoRow icon={<Calendar className="h-4 w-4" />} label="Last Visit" value={formatDate(patient.lastVisit)} />
            {patient.nextAppointment && (
              <PatientInfoRow
                icon={<Calendar className="h-4 w-4" />}
                label="Next Appointment"
                value={formatDate(patient.nextAppointment)}
              />
            )}
          </div>
        </Section>

        {patient.notes && (
          <Section title="Clinical Notes">
            <p className="text-sm leading-relaxed text-foreground/80">{patient.notes}</p>
          </Section>
        )}
      </div>
    </DialogContent>
  </Dialog>
);

export default PatientDetailDialog;
