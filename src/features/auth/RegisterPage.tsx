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
import { registerSchema, type RegisterFormData } from '@/schemas/auth';
import { extractErrorMessage } from '@/utils/error';

const RegisterPage = () => {
  const { register: registerUser, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { displayName: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data.email, data.password, data.displayName);
      toast.success('Account created! Check your inbox to verify your email.');
      navigate('/verify-email', { replace: true });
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
          <CardTitle className="text-xl">Create account</CardTitle>
          <CardDescription>Sign up to access the healthcare platform</CardDescription>
        </CardHeader>
        <CardContent>
          <GoogleSignInButton
            onClick={handleGoogle}
            isLoading={googleLoading}
            label="Sign up with Google"
          />

          <AuthDivider />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Controller
              name="displayName"
              control={control}
              render={({ field }) => (
                <InputContainer title="Full name" error={errors.displayName?.message}>
                  <Input
                    type="text"
                    placeholder="Dr. Jane Smith"
                    autoComplete="name"
                    {...field}
                  />
                </InputContainer>
              )}
            />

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
                      placeholder="Min. 6 characters"
                      autoComplete="new-password"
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

            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <InputContainer title="Confirm password" error={errors.confirmPassword?.message}>
                  <div className="relative">
                    <Input
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      className="pr-10"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                      tabIndex={-1}
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </InputContainer>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting || googleLoading}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating account…
                </>
              ) : (
                'Create account'
              )}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default RegisterPage;
