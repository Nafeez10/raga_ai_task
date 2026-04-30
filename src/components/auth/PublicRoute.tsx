import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import PageLoader from '@/components/layout/PageLoader';

const PublicRoute = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <PageLoader />;
  if (user) {
    return user.emailVerified
      ? <Navigate to="/dashboard" replace />
      : <Navigate to="/verify-email" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
