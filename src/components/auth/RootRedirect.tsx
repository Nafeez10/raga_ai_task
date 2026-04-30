import { Navigate } from 'react-router-dom';

import { useAuth } from '@/context/AuthContext';
import PageLoader from '@/components/layout/PageLoader';

const RootRedirect = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <PageLoader />;
  if (!user) return <Navigate to='/login' replace />;
  if (!user.emailVerified) return <Navigate to='/verify-email' replace />;

  return <Navigate to='/dashboard' replace />;
};

export default RootRedirect;
