import { Button } from '@/components/ui/button';
import KpiStatsGrid from '@/components/analytics/KpiStatsGrid';
import CriticalPatientsCard from '@/components/dashboard/CriticalPatientsCard';
import RecentPatientsCard from '@/components/dashboard/RecentPatientsCard';
import { useAnalyticsStats } from '@/api/routes/AnalyticsAPI';
import { usePatients } from '@/api/routes/PatientsAPI';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { getDisplayName } from '@/utils/user';

const RECENT_PATIENTS_LIMIT = 5;

const DashboardPage = () => {
  const { user } = useAuth();
  const { sendLocalNotification } = useNotifications();

  const { stats, isLoading: statsLoading } = useAnalyticsStats();
  const { patients: criticalPatients, isLoading: criticalLoading } = usePatients({
    status: 'Critical',
  });
  const { patients: allPatients, isLoading: recentLoading } = usePatients({});

  const recentPatients = allPatients.slice(0, RECENT_PATIENTS_LIMIT);

  const handleTestNotification = () => {
    sendLocalNotification(
      'Test Notification',
      'This is a local notification from Health View',
      '/dashboard',
    );
  };

  return (
    <div className='space-y-6 animate-fade-in-up'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
          <p className='text-sm text-muted-foreground'>
            Welcome back, {getDisplayName(user)}
          </p>
        </div>

        <Button variant='outline' size='sm' onClick={handleTestNotification}>
          Test Notification
        </Button>
      </div>

      <KpiStatsGrid stats={stats} isLoading={statsLoading} />

      <div className='grid gap-6 lg:grid-cols-2'>
        <CriticalPatientsCard
          patients={criticalPatients}
          isLoading={criticalLoading}
        />
        <RecentPatientsCard
          patients={recentPatients}
          isLoading={recentLoading}
        />
      </div>
    </div>
  );
};

export default DashboardPage;
