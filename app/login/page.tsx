'use client';

import { useState, Suspense } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const error = searchParams.get('error');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const { signIn, signInWithGoogle, resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setLoginError(null);
    setStatusMessage(null);

    const result = await signIn(email, password);

    if (!result.success) {
      setLoginError(result.error || 'Invalid email or password');
      setLoading(false);
      return;
    }

    router.push(callbackUrl);
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    setLoginError(null);
    setStatusMessage(null);

    const result = await signInWithGoogle();
    setGoogleLoading(false);

    if (!result.success) {
      setLoginError(result.error || 'Google sign in could not be completed');
      return;
    }

    router.push(callbackUrl);
  };

  const handleReset = async () => {
    setLoginError(null);
    setStatusMessage(null);

    if (!email) {
      setLoginError('Enter your email address first, then click forgot password.');
      return;
    }

    setResetLoading(true);
    const result = await resetPassword(email);
    setResetLoading(false);

    if (!result.success) {
      setLoginError(result.error || 'Password reset could not be sent');
      return;
    }

    setStatusMessage('Password reset email sent. Check your inbox.');
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f1f7] pt-24 text-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(216,205,217,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(216,205,217,0.18)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(82,10,90,0.14),transparent_35%,rgba(30,128,249,0.10)_78%,transparent)]" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_28rem] lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-primary shadow-md shadow-brand-primary/10">
              <ShieldCheck className="h-6 w-6" aria-hidden />
            </span>
            <span className="font-display text-xl font-bold text-slate-950">Upsilon Cyber Defense</span>
          </Link>
          <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Secure client access</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
            Access your security workspace
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Sign in to manage services, review security resources, and continue your cybersecurity engagement with Upsilon.
          </p>
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {['24/7 support', 'Secure access', 'Enterprise reporting'].map((item) => (
              <div key={item} className="rounded-lg border border-brand-border bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-lg border border-brand-border bg-white p-6 shadow-2xl shadow-brand-primary/10 sm:p-8"
        >
          <div className="mb-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-light text-brand-primary ring-1 ring-brand-border">
              <LockKeyhole className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-950">Log in to your account</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use your registered work email or continue with Google.</p>
          </div>

          {(error || loginError) && (
            <div className="mb-5 rounded-lg border border-red-500/30 bg-red-50 p-4 text-sm font-semibold text-red-800">
              {error === 'CredentialsSignin' ? 'Invalid email or password' : loginError || 'An error occurred'}
            </div>
          )}

          {statusMessage && (
            <div className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
              {statusMessage}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogle}
            disabled={googleLoading}
            className="mb-5 flex w-full items-center justify-center gap-3 rounded-lg border border-brand-border bg-white px-4 py-3 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-brand-primary">G</span>
            {googleLoading ? 'Connecting...' : 'Continue with Google'}
          </button>

          <div className="mb-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-brand-border" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">or</span>
            <div className="h-px flex-1 bg-brand-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-bold text-slate-700">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-brand-border bg-[#fbf9fc] p-3 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                placeholder="you@company.com"
                required
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-4">
                <label htmlFor="password" className="block text-sm font-bold text-slate-700">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={resetLoading}
                  className="text-sm font-semibold text-brand-primary hover:text-brand-primary-hover disabled:opacity-70"
                >
                  {resetLoading ? 'Sending...' : 'Forgot password?'}
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-brand-border bg-[#fbf9fc] p-3 pr-11 text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-brand-primary"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-brand-primary px-4 py-3 font-bold text-white shadow-lg shadow-brand-primary/20 transition hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>
        </motion.section>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f6f1f7] text-slate-600">
          Loading...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
