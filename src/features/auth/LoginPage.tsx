import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import InputContainer from '@/components/ui/input-container';
import AuthLayout from '@/components/auth/AuthLayout';
import AuthDivider from '@/components/auth/AuthDivider';
import GoogleSignInButton from '@/components/auth/GoogleSignInButton';
import { useAuth } from '@/context/AuthContext';
import { loginSchema, type LoginFormData } from '@/schemas/auth';
import { extractErrorMessage } from '@/utils/error';

const LoginPage = () => {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const { emailVerified } = await login(data.email, data.password);
      if (emailVerified) {
        toast.success('Welcome back!');
        navigate('/dashboard', { replace: true });
      } else {
        navigate('/verify-email', { replace: true });
      }
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      toast.success('Signed in with Google!');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      toast.error(extractErrorMessage(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Sign in</CardTitle>
          <CardDescription>Enter your credentials to access the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <GoogleSignInButton onClick={handleGoogle} isLoading={googleLoading} />

          <AuthDivider />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <InputContainer title="Email address" error={errors.email?.message}>
                  <Input
                    type="email"
                    placeholder="doctor@hospital.com"
                    autoComplete="email"
                    {...field}
                  />
                </InputContainer>
              )}
            />

            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <InputContainer title="Password" error={errors.password?.message}>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      className="pr-10"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </InputContainer>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting || googleLoading}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-medium text-primary underline-offset-4 hover:underline">
              Create one
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default LoginPage;
