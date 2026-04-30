import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { MailCheck, RefreshCw, LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AuthLayout from '@/components/auth/AuthLayout';
import { useAuth } from '@/context/AuthContext';
import { extractErrorMessage } from '@/utils/error';

const POLL_SECONDS = 10;
const RESEND_COOLDOWN_SECONDS = 60;

const RING_RADIUS = 22;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const VerifyEmailPage = () => {
  const { user, reloadUser, resendVerificationEmail, logout } = useAuth();
  const navigate = useNavigate();

  const [countdown, setCountdown] = useState(POLL_SECONDS);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const checkVerification = useCallback(async () => {
    setIsChecking(true);
    try {
      await reloadUser();
    } finally {
      setIsChecking(false);
    }
  }, [reloadUser]);

  // Show toast and let VerifyEmailRoute redirect when user becomes verified
  useEffect(() => {
    if (user?.emailVerified) {
      toast.success('Email verified! Welcome to Health View.');
    }
  }, [user?.emailVerified]);

  // Main poll countdown — fires checkVerification every POLL_SECONDS
  useEffect(() => {
    const tick = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          checkVerification();
          return POLL_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(tick);
  }, [checkVerification]);

  // Resend cooldown — recursive timeout pattern
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  const handleResend = async () => {
    try {
      await resendVerificationEmail();
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      toast.success('Verification email sent!');
    } catch (err) {
      toast.error(extractErrorMessage(err));
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const ringOffset = RING_CIRCUMFERENCE * (1 - countdown / POLL_SECONDS);

  return (
    <AuthLayout>
      <Card>
        <CardHeader className="items-center text-center">
          <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <MailCheck className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-xl">Check your inbox</CardTitle>
          <CardDescription>
            We sent a verification link to{' '}
            <span className="font-medium text-foreground">{user?.email}</span>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-center text-sm text-muted-foreground">
            Click the link in the email to activate your account. This page checks automatically.
          </p>

          {/* Countdown ring */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative flex h-14 w-14 items-center justify-center">
              <svg className="-rotate-90" width="56" height="56" aria-hidden="true">
                <circle
                  cx="28"
                  cy="28"
                  r={RING_RADIUS}
                  fill="none"
                  strokeWidth="3"
                  className="stroke-muted"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={RING_RADIUS}
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={ringOffset}
                  className="stroke-primary transition-[stroke-dashoffset] duration-1000 ease-linear"
                />
              </svg>
              <span className="absolute flex items-center justify-center">
                {isChecking ? (
                  <RefreshCw className="h-4 w-4 animate-spin text-primary" />
                ) : (
                  <span className="text-sm font-semibold tabular-nums">{countdown}</span>
                )}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {isChecking ? 'Checking…' : `Next check in ${countdown}s`}
            </p>
          </div>

          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleResend}
              disabled={resendCooldown > 0}
            >
              {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend verification email'}
            </Button>

            <Button
              variant="ghost"
              className="w-full text-muted-foreground hover:text-foreground"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Use a different account
            </Button>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default VerifyEmailPage;
