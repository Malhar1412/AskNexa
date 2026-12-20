import React, { useMemo, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Mail } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { BrandMark } from '../components/BrandMark';
import { AUTH_ILLUSTRATION_PATH } from '../data/defaultState';

export function AuthRegisterPage() {
  const { state, updateAccount, navigate } = useWorkspace();
  const [fullName, setFullName] = useState(state.account.fullName);
  const [email, setEmail] = useState(state.account.email);
  const [password, setPassword] = useState('NexaSupport2026!');
  const [confirm, setConfirm] = useState('NexaSupport2026!');
  const [terms, setTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imgFailed, setImgFailed] = useState(false);

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    const label = score >= 4 ? 'Strong' : score >= 2 ? 'Medium' : 'Weak';
    const barClass = score >= 4 ? 'bg-success' : score >= 2 ? 'bg-warning' : 'bg-light-error';
    const textClass = score >= 4 ? 'text-success' : score >= 2 ? 'text-warning' : 'text-light-error';
    return { score, label, barClass, textClass };
  }, [password]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid work email address.';
    }
    if (password.length < 8) nextErrors.password = 'Password must be at least 8 characters.';
    if (password !== confirm) nextErrors.confirm = 'Passwords do not match.';
    if (!terms) nextErrors.terms = 'You must accept the terms to continue.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    updateAccount({ fullName: fullName.trim(), email: email.trim(), verified: false, signedIn: true });
    navigate('verify');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
      <main className="lg:col-span-6 bg-light-surface-container-lowest flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between gap-4">
          <BrandMark onClick={() => navigate('landing')} />
          <button
            type="button"
            onClick={() => navigate('login')}
            className="font-label text-label-lg text-light-primary hover:underline"
          >
            Log in
          </button>
        </div>

        <div className="w-full max-w-md mx-auto my-10">
          <div className="mb-7">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Create your company account
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2">
              Start building your AI customer support assistant in minutes.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Full name</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
              {errors.name && (
                <span className="font-body text-label-sm text-light-error" role="alert">
                  {errors.name}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Work email</span>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-light-outline absolute left-3.5 pointer-events-none" aria-hidden="true" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </div>
              {errors.email && (
                <span className="font-body text-label-sm text-light-error" role="alert">
                  {errors.email}
                </span>
              )}
            </label>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-password" className="font-label text-label-lg text-light-on-surface">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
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
              <div className="flex items-center gap-2 pt-1">
                <div className="flex-1 grid grid-cols-4 gap-1.5">
                  {[0, 1, 2, 3].map((idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-colors ${
                        idx < strength.score ? strength.barClass : 'bg-light-outline-variant'
                      }`}
                    />
                  ))}
                </div>
                <span className={`font-label text-label-sm ${strength.textClass}`}>{strength.label}</span>
              </div>
              {errors.password && (
                <span className="font-body text-label-sm text-light-error" role="alert">
                  {errors.password}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-confirm" className="font-label text-label-lg text-light-on-surface">
                Confirm password
              </label>
              <div className="relative flex items-center">
                <input
                  id="reg-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full pl-3.5 pr-11 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label="Toggle confirm password visibility"
                  className="absolute right-3 text-light-outline hover:text-light-on-surface"
                >
                  {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirm && (
                <span className="font-body text-label-sm text-light-error" role="alert">
                  {errors.confirm}
                </span>
              )}
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-0.5 rounded-sm border-light-outline-variant text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface-variant">
                I agree to the <span className="text-light-primary">Terms of Service</span> and{' '}
                <span className="text-light-primary">Privacy Policy</span>.
              </span>
            </label>
            {errors.terms && (
              <span className="font-body text-label-sm text-light-error" role="alert">
                {errors.terms}
              </span>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Create Account &amp; Verify Email</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <p className="font-label text-label-sm text-light-outline text-center">
          Already have a workspace?{' '}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-light-primary hover:underline"
          >
            Sign in here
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
                  Knowledge-grounded support workspace
                </p>
              </div>
            ) : (
              <img
                src={AUTH_ILLUSTRATION_PATH}
                alt="AskNexa AI knowledge base and intelligent chat workflow illustration"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-80 object-cover object-left"
              />
            )}
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-light-on-primary-container">
              Your knowledge. Intelligent conversations.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Connect your company documents, customize your assistant&apos;s appearance, and embed AskNexa on your website in six guided steps.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
