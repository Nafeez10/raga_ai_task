import { Activity } from 'lucide-react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const AuthLayout = ({ children }: Props) => (
  <div className='flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted p-4'>
    <div className='w-full max-w-md animate-fade-in-up'>

      <div className='mb-8 text-center'>
        <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground'>
          <Activity className='h-6 w-6' />
        </div>
        <h1 className='text-2xl font-bold tracking-tight'>Health View</h1>
        <p className='mt-1 text-sm text-muted-foreground'>
          B2B Healthcare Management Platform
        </p>
      </div>

      {children}

    </div>
  </div>
);

export default AuthLayout;
