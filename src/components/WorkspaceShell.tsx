import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Bot,
  Code2,
  FlaskConical,
  LogOut,
  Menu,
  MessageSquare,
  Palette,
  Settings,
  X,
} from 'lucide-react';
import { AppRoute } from '../types';
import { getInitials, useWorkspace } from '../context/WorkspaceContext';
import { BrandMark } from './BrandMark';

interface WorkspaceShellProps {
  activeNav: 'overview' | 'conversations' | 'settings';
  headerExtras?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: string;
  label: string;
  route: AppRoute;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', route: 'dashboard', icon: BarChart3 },
  { id: 'conversations', label: 'Conversations', route: 'conversations', icon: MessageSquare },
  { id: 'kb', label: 'Knowledge Base', route: 'onboarding-3', icon: BookOpen },
  { id: 'appearance', label: 'Appearance', route: 'onboarding-4', icon: Palette },
  { id: 'playground', label: 'Playground', route: 'onboarding-5', icon: Bot },
  { id: 'embed', label: 'Embed & Connect', route: 'onboarding-6', icon: Code2 },
  { id: 'settings', label: 'Settings', route: 'settings', icon: Settings },
];

export function WorkspaceShell({ activeNav, headerExtras, children }: WorkspaceShellProps) {
  const { state, navigate, updateAccount } = useWorkspace();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const websiteHost = state.company.websiteUrl
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '');

  const handleSignOut = () => {
    updateAccount({ signedIn: false });
    navigate('login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant px-4 sm:px-6 h-16 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT text-light-on-surface-variant hover:bg-light-surface-container-low"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
          <BrandMark onClick={() => navigate('landing')} />
          <span className="hidden sm:inline-block text-light-outline-variant" aria-hidden="true">
            |
          </span>
          <span
            className={`hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${
              state.bot.isPaused
                ? 'bg-warning-container text-on-warning-container'
                : 'bg-success-container text-on-success-container'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                state.bot.isPaused ? 'bg-warning' : 'bg-success'
              }`}
              aria-hidden="true"
            />
            <span>
              {state.bot.name} · {state.bot.isPaused ? 'Paused' : 'Live'}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {headerExtras}
          <button
            type="button"
            onClick={() => navigate('onboarding-5')}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
          >
            <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Test Bot</span>
          </button>
          <div
            className="w-9 h-9 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center font-label text-label-lg shrink-0"
            title={`${state.account.fullName} · ${state.company.name}`}
          >
            {getInitials(state.account.fullName)}
          </div>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 relative">
        <aside
          className={`${
            mobileNavOpen ? 'flex' : 'hidden'
          } lg:flex lg:col-span-3 xl:col-span-2 bg-light-surface-container-lowest border-b lg:border-b-0 lg:border-r border-light-outline-variant p-5 flex-col gap-6`}
        >
          <nav aria-label="Workspace navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeNav;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileNavOpen(false);
                    navigate(item.route);
                  }}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-DEFAULT font-label text-label-lg transition-colors text-left whitespace-nowrap ${
                    isActive
                      ? 'bg-light-primary-container text-light-on-primary-container'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 border-t border-light-outline-variant flex flex-col gap-3">
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1">
              <p className="font-label text-label-lg text-light-on-surface truncate">
                {state.company.name}
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant truncate">
                {websiteHost}
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex items-center gap-2 px-3 py-2 rounded-DEFAULT text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface font-label text-label-sm text-left"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </aside>

        <main className="lg:col-span-9 xl:col-span-10 p-6 lg:p-8 flex flex-col gap-6 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
