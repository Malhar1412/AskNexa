import React from 'react';
import { Check, CheckCircle2, Clock, Cloud, Info } from 'lucide-react';
import { AppRoute } from '../types';
import { useWorkspace } from '../context/WorkspaceContext';
import { BrandMark } from './BrandMark';

interface OnboardingShellProps {
  currentStep: 1 | 2 | 3 | 4 | 5 | 6;
  tip: string;
  children: React.ReactNode;
}

const STEPS: Array<{ step: 1 | 2 | 3 | 4 | 5 | 6; label: string; route: AppRoute }> = [
  { step: 1, label: 'Company profile', route: 'onboarding-1' },
  { step: 2, label: 'Create AI chatbot', route: 'onboarding-2' },
  { step: 3, label: 'Upload knowledge', route: 'onboarding-3' },
  { step: 4, label: 'Customize appearance', route: 'onboarding-4' },
  { step: 5, label: 'Test AI chatbot', route: 'onboarding-5' },
  { step: 6, label: 'Connect website', route: 'onboarding-6' },
];

const PROGRESS_MAP: Record<1 | 2 | 3 | 4 | 5 | 6, { pct: number; est: string }> = {
  1: { pct: 16, est: 'Est. 5 mins remaining' },
  2: { pct: 33, est: 'Est. 4 mins remaining' },
  3: { pct: 50, est: 'Est. 3 mins remaining' },
  4: { pct: 67, est: 'Est. 2 mins remaining' },
  5: { pct: 83, est: 'Est. 1 min remaining' },
  6: { pct: 100, est: 'Final step' },
};

export function OnboardingShell({ currentStep, tip, children }: OnboardingShellProps) {
  const { navigate } = useWorkspace();
  const progress = PROGRESS_MAP[currentStep];
  const isFinal = currentStep === 6;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 h-16 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark onClick={() => navigate('landing')} />
          <span className="hidden sm:inline-block text-light-outline-variant" aria-hidden="true">
            |
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
            <Cloud className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
            <span>Draft saved automatically</span>
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span
            className={`hidden md:inline-flex items-center gap-1.5 font-label text-label-sm whitespace-nowrap ${
              isFinal ? 'text-success' : 'text-light-on-surface-variant'
            }`}
          >
            {isFinal ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{progress.est}</span>
          </span>
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="px-3.5 py-1.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
          >
            Save &amp; Exit
          </button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-r border-light-outline-variant p-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between font-label text-label-sm">
              <span className="text-light-on-surface-variant">Onboarding Progress</span>
              <span
                className={`tabular-nums font-semibold ${
                  isFinal ? 'text-success' : 'text-light-primary'
                }`}
              >
                {progress.pct}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isFinal ? 'bg-success' : 'bg-light-primary'
                }`}
                style={{ width: `${progress.pct}%` }}
              />
            </div>
          </div>

          <nav aria-label="Onboarding steps" className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-col gap-1.5">
            {STEPS.map((item) => {
              const completed = item.step < currentStep;
              const active = item.step === currentStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT font-label text-label-lg text-left transition-colors ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : completed
                        ? 'text-light-on-surface hover:bg-light-surface-container-low'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {completed ? (
                    <span className="w-6 h-6 rounded-full bg-success-container text-success flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  ) : active ? (
                    <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                      {item.step}
                    </span>
                  ) : (
                    <span className="w-6 h-6 rounded-full border border-light-outline-variant text-light-outline flex items-center justify-center font-label text-label-sm shrink-0">
                      {item.step}
                    </span>
                  )}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:flex mt-auto p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant items-start gap-2.5">
            <Info className="w-4 h-4 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-label-sm text-light-on-surface-variant">{tip}</p>
          </div>
        </aside>

        <main className="lg:col-span-9 p-6 sm:p-8 lg:p-12 flex flex-col items-center">
          {children}
        </main>
      </div>
    </div>
  );
}
