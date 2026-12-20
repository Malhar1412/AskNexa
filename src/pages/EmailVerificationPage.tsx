import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, MailCheck } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { BrandMark } from '../components/BrandMark';

export function EmailVerificationPage() {
  const { state, updateAccount, navigate } = useWorkspace();
  const [digits, setDigits] = useState<string[]>(['4', '8', '2', '9', '1', '6']);
  const [verified, setVerified] = useState(false);
  const [resent, setResent] = useState(false);
  const [error, setError] = useState('');
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const handleDigitChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setError('');
    if (clean && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = [...digits];
    for (let i = 0; i < 6; i++) {
      next[i] = pasted[i] ?? '';
    }
    setDigits(next);
    inputsRef.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (digits.some((d) => !d)) {
      setError('Please enter all 6 digits of your verification code.');
      return;
    }
    setError('');
    setVerified(true);
    updateAccount({ verified: true });
    setTimeout(() => {
      navigate('onboarding-1');
    }, 650);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-6 bg-light-surface">
      <header className="max-w-5xl w-full mx-auto py-2 flex items-center justify-between gap-4">
        <BrandMark onClick={() => navigate('landing')} />
        <button
          type="button"
          onClick={() => navigate('register')}
          className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface"
        >
          Change email
        </button>
      </header>

      <main className="w-full max-w-md mx-auto my-10">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-8 shadow-sm flex flex-col items-center text-center gap-5">
          <div className="w-14 h-14 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
            <MailCheck className="w-7 h-7" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Check your work inbox
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              We sent a 6-digit verification code to{' '}
              <strong className="text-light-on-surface font-medium">{state.account.email}</strong>. Enter it below to launch your onboarding wizard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
            <div
              className="grid grid-cols-6 gap-2.5"
              aria-label="6-digit verification code"
              onPaste={handlePaste}
            >
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputsRef.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  aria-label={`Digit ${idx + 1}`}
                  className="h-12 text-center font-headline text-title-lg rounded-DEFAULT border border-light-outline-variant bg-light-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none tabular-nums"
                />
              ))}
            </div>

            {error && (
              <p className="font-body text-label-sm text-light-error" role="alert">
                {error}
              </p>
            )}

            {verified && (
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-DEFAULT bg-success-container text-on-success-container font-label text-label-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email verified! Redirecting to onboarding...</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Verify &amp; Start Onboarding</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <div className="pt-3 border-t border-light-outline-variant w-full flex items-center justify-between font-label text-label-sm text-light-on-surface-variant">
            <span>Didn&apos;t receive the email?</span>
            <button
              type="button"
              onClick={() => {
                setResent(true);
                setTimeout(() => setResent(false), 3000);
              }}
              className="text-light-primary hover:underline"
            >
              {resent ? 'Code resent' : 'Resend code'}
            </button>
          </div>
        </div>
      </main>

      <footer className="max-w-5xl w-full mx-auto py-2 text-center font-label text-label-sm text-light-outline">
        AskNexa AI · Enterprise Workspace Security
      </footer>
    </div>
  );
}
