import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Mail } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { BrandMark } from '../components/BrandMark';
import { AUTH_ILLUSTRATION_PATH } from '../data/defaultState';

export function AuthLoginPage() {
  const { state, updateAccount, navigate } = useWorkspace();
  const [email, setEmail] = useState(state.account.email);
  const [password, setPassword] = useState('NexaSupport2026!');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setError('');
    updateAccount({ email: email.trim(), signedIn: true });
    navigate(state.bot.isLive ? 'onboarding-1' : 'onboarding-1');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      <main className="lg:col-span-6 bg-light-surface-container-lowest flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between gap-4">
          <BrandMark onClick={() => navigate('landing')} />
          <button
            type="button"
            onClick={() => navigate('register')}
            className="font-label text-label-lg text-light-primary hover:underline"
          >
            Create account
          </button>
        </div>

        <div className="w-full max-w-md mx-auto my-12">
          <div className="mb-7">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Welcome back
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Sign in to manage your AI assistants and knowledge base.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Work email</span>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-light-outline absolute left-3.5 pointer-events-none" aria-hidden="true" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </div>
            </label>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="font-label text-label-lg text-light-on-surface">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotSent(true)}
                  className="font-label text-label-sm text-light-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative flex items-center">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-3.5 pr-11 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 text-light-outline hover:text-light-on-surface"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {forgotSent && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-DEFAULT bg-success-container text-on-success-container font-label text-label-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Password reset instructions sent to {email || 'your inbox'}.</span>
              </div>
            )}

            {error && (
              <span className="font-body text-label-sm text-light-error" role="alert">
                {error}
              </span>
            )}

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded-sm border-light-outline-variant text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface-variant">
                Keep me signed in for 30 days
              </span>
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Sign In to Workspace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <p className="font-label text-label-sm text-light-outline text-center">
          New to AskNexa AI?{' '}
          <button
            type="button"
            onClick={() => navigate('register')}
            className="text-light-primary hover:underline"
          >
            Get started free
          </button>
        </p>
      </main>

      <aside className="lg:col-span-6 bg-light-primary-container border-l border-light-outline-variant p-8 lg:p-14 flex flex-col justify-center items-center">
        <div className="max-w-lg w-full flex flex-col gap-6">
          <div className="rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-lowest">
            {imgFailed ? (
              <div className="w-full h-80 bg-gradient-to-br from-light-primary-container via-light-surface-container-lowest to-light-secondary-container flex flex-col items-center justify-center p-8 text-center">
                <p className="font-headline text-title-lg text-light-on-primary-container">AskNexa AI</p>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  Enterprise support, grounded in your truth
                </p>
              </div>
            ) : (
              <img
                src={AUTH_ILLUSTRATION_PATH}
                alt="AskNexa AI workspace illustration"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-80 object-cover object-left"
              />
            )}
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-light-on-primary-container">
              Enterprise support, grounded in your truth.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Update your knowledge documents, test edge-case questions with source citations, and manage your live website widget.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
