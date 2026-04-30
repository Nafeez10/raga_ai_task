import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';

import ThemeProvider from '@/components/theme-provider';
import { AuthProvider } from '@/context/AuthContext';
import { NotificationProvider } from '@/context/NotificationContext';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import PublicRoute from '@/components/auth/PublicRoute';
import VerifyEmailRoute from '@/components/auth/VerifyEmailRoute';
import RootRedirect from '@/components/auth/RootRedirect';
import NotificationPanel from '@/components/notifications/NotificationPanel';
import PageLoader from '@/components/layout/PageLoader';

const LoginPage = lazy(() => import('@/features/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage'));
const VerifyEmailPage = lazy(() => import('@/features/auth/VerifyEmailPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'));
const AnalyticsPage = lazy(() => import('@/features/analytics/AnalyticsPage'));
const PatientsPage = lazy(() => import('@/features/patients/PatientsPage'));

const App = () => (
  <BrowserRouter>
    <ThemeProvider defaultTheme='system'>
      <AuthProvider>
        <NotificationProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<PublicRoute />}>
                <Route path='/login' element={<LoginPage />} />
                <Route path='/register' element={<RegisterPage />} />
              </Route>

              <Route element={<VerifyEmailRoute />}>
                <Route path='/verify-email' element={<VerifyEmailPage />} />
              </Route>

              <Route element={<ProtectedRoute />}>
                <Route path='/dashboard' element={<DashboardPage />} />
                <Route path='/analytics' element={<AnalyticsPage />} />
                <Route path='/patients' element={<PatientsPage />} />
              </Route>

              <Route path='/' element={<RootRedirect />} />
              <Route path='*' element={<RootRedirect />} />
            </Routes>
          </Suspense>

          <NotificationPanel />
          <Toaster richColors position='top-right' />
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
