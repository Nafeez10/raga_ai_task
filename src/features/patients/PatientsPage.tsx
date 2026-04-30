import { Skeleton } from '@/components/ui/skeleton';
import PatientFilters from '@/components/patients/PatientFilters';
import PatientGridCard from '@/components/patients/PatientGridCard';
import PatientListRow from '@/components/patients/PatientListRow';
import PatientViewToggle from '@/components/patients/PatientViewToggle';
import { usePatients } from '@/api/routes/PatientsAPI';
import { usePatientFilters } from '@/hooks/usePatientFilters';
import type { Patient } from '@/types';

const PatientsPage = () => {
  const {
    search,
    status,
    department,
    viewMode,
    setSearch,
    setStatus,
    setDepartment,
    setViewMode,
  } = usePatientFilters();

  const { patients, total, isLoading } = usePatients({
    search,
    status: status === 'All' ? undefined : status,
    department: department === 'All' ? undefined : department,
  });

  return (
    <div className='space-y-5 animate-fade-in-up'>
      <div className='flex items-center justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Patients</h1>
          <p className='text-sm text-muted-foreground'>
            {isLoading ? 'Loading…' : `${total} patient${total !== 1 ? 's' : ''} found`}
          </p>
        </div>

        <PatientViewToggle viewMode={viewMode} onChange={setViewMode} />
      </div>

      <PatientFilters
        search={search}
        status={status}
        department={department}
        onSearch={setSearch}
        onStatus={setStatus}
        onDepartment={setDepartment}
      />

      <PatientList
        patients={patients}
        isLoading={isLoading}
        viewMode={viewMode}
      />
    </div>
  );
};

// ─── Patient list sub-component ───────────────────────────────────────────────

interface PatientListProps {
  patients: Patient[];
  isLoading: boolean;
  viewMode: 'grid' | 'list';
}

const PatientList = ({ patients, isLoading, viewMode }: PatientListProps) => {
  if (isLoading) {
    return viewMode === 'grid' ? (
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_item, index) => (
          <Skeleton key={index} className='h-52 w-full rounded-xl' />
        ))}
      </div>
    ) : (
      <div className='space-y-2'>
        {Array.from({ length: 6 }).map((_item, index) => (
          <Skeleton key={index} className='h-16 w-full rounded-lg' />
        ))}
      </div>
    );
  }

  if (patients.length === 0) {
    return (
      <div className='flex flex-col items-center gap-3 py-16 text-center text-muted-foreground'>
        <p className='text-lg font-medium'>No patients found</p>
        <p className='text-sm'>Try adjusting your filters</p>
      </div>
    );
  }

  return viewMode === 'grid' ? (
    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {patients.map((patient, index) => (
        <PatientGridCard key={patient.id} patient={patient} index={index} />
      ))}
    </div>
  ) : (
    <div className='space-y-2'>
      {patients.map((patient, index) => (
        <PatientListRow key={patient.id} patient={patient} index={index} />
      ))}
    </div>
  );
};

export default PatientsPage;
