import React from 'react';
import { ArrowLeft, ArrowRight, Bot } from 'lucide-react';
import { OnboardingShell } from '../components/OnboardingShell';
import { useWorkspace } from '../context/WorkspaceContext';
import { BotPersonality, BotPurpose } from '../types';

const PURPOSES: BotPurpose[] = [
  'Customer support',
  'Product assistance',
  'Frequently asked questions',
  'Sales assistance',
  'General business assistant',
];

const PERSONALITIES: BotPersonality[] = ['Professional', 'Friendly', 'Formal', 'Concise'];

const LANGUAGES = ['English (US)', 'English (UK)', 'Spanish', 'French', 'German', 'Portuguese'];

const TONE_PREVIEW: Record<BotPersonality, (name: string) => string> = {
  Professional: (n) =>
    `Hello! I am ${n}. How may I assist you with your shipment or account inquiry today?`,
  Friendly: (n) =>
    `Hey there! I'm ${n} — happy to help! What can I look up for you today?`,
  Formal: (n) =>
    `Good day. You have reached ${n}. Please state your inquiry so I may direct you to the appropriate documentation.`,
  Concise: (n) => `${n} ready. Ask a question to get started.`,
};

export function Step2ChatbotSetup() {
  const { state, updateBot, navigate } = useWorkspace();
  const { bot } = state;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('onboarding-3');
  };

  return (
    <OnboardingShell
      currentStep={2}
      tip="Why this step? Defining your assistant's role and personality shapes how it greets and answers customers."
    >
      <div className="w-full max-w-5xl flex flex-col gap-8">
        <div>
          <span className="font-label text-label-sm text-light-primary font-medium">
            Step 2 of 6
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">
            Let&apos;s create your AI assistant.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2">
            Name your chatbot and choose how it communicates with visitors on your site.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            className="xl:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-6"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Chatbot name</span>
              <input
                type="text"
                value={bot.name}
                onChange={(e) => updateBot({ name: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Chatbot description
              </span>
              <textarea
                rows={2}
                value={bot.description}
                onChange={(e) => updateBot({ description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Primary language
              </span>
              <select
                value={bot.language}
                onChange={(e) => updateBot({ language: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">
                Chatbot purpose
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PURPOSES.map((purpose, idx) => {
                  const selected = bot.purpose === purpose;
                  return (
                    <button
                      key={purpose}
                      type="button"
                      onClick={() => updateBot({ purpose })}
                      className={`px-3.5 py-2.5 rounded-DEFAULT font-label text-label-lg text-left transition-colors ${
                        idx === PURPOSES.length - 1 ? 'sm:col-span-2' : ''
                      } ${
                        selected
                          ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                          : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {purpose}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">Personality</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PERSONALITIES.map((tone) => {
                  const selected = bot.personality === tone;
                  return (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => updateBot({ personality: tone })}
                      className={`px-3 py-2 rounded-DEFAULT font-label text-label-lg text-center transition-colors ${
                        selected
                          ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                          : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {tone}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate('onboarding-1')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
              >
                <span>Continue to Knowledge Base</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* Live Mini Chatbot Preview */}
          <div className="xl:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Live Assistant Preview
              </span>
              <span className="font-label text-label-sm text-light-primary font-medium">
                {bot.personality}
              </span>
            </div>
            <div className="px-5 py-4 bg-light-primary text-light-on-primary flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-headline text-title-md truncate">
                  {bot.name.trim() || 'AskNexa Assistant'}
                </p>
                <p className="font-label text-label-sm opacity-90">{bot.purpose}</p>
              </div>
            </div>
            <div className="p-5 bg-light-surface flex flex-col gap-3 min-h-[220px]">
              <div className="self-start max-w-[90%] rounded-md rounded-tl-sm bg-light-surface-container-lowest border border-light-outline-variant p-3.5">
                <p className="font-body text-body-md text-light-on-surface">
                  {TONE_PREVIEW[bot.personality](bot.name.trim() || 'AskNexa Assistant')}
                </p>
              </div>
              <p className="font-label text-label-sm text-light-outline mt-auto pt-4">
                Language: {bot.language}
              </p>
            </div>
          </div>
        </div>
      </div>
    </OnboardingShell>
  );
}
