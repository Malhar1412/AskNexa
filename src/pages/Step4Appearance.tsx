import { ArrowLeft, ArrowRight, Bot, Headphones, MessageSquare, Send, X } from 'lucide-react';
import { OnboardingShell } from '../components/OnboardingShell';
import { getInitials, useWorkspace } from '../context/WorkspaceContext';
import { BRAND_COLOR_OPTIONS } from '../data/defaultState';

export function Step4Appearance() {
  const { state, updateBot, updateAppearance, navigate } = useWorkspace();
  const { bot, appearance, company } = state;

  const selectedColor =
    BRAND_COLOR_OPTIONS.find((c) => c.key === appearance.brandColorKey) ?? BRAND_COLOR_OPTIONS[0];

  const chips = appearance.suggestedQuestions
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  const LauncherGlyph =
    appearance.launcherIcon === 'bot'
      ? Bot
      : appearance.launcherIcon === 'support'
        ? Headphones
        : MessageSquare;

  const isDarkWidget = appearance.theme === 'dark';

  return (
    <OnboardingShell
      currentStep={4}
      tip="Why this step? Matching your widget to your website's colors and tone builds visitor trust immediately."
    >
      <div className="w-full max-w-6xl flex flex-col gap-6">
        <div>
          <span className="font-label text-label-sm text-light-primary font-medium">
            Step 4 of 6
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">
            Make your chatbot feel like your brand.
          </h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="xl:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">
                Chatbot display name
              </span>
              <input
                type="text"
                value={bot.name}
                onChange={(e) => updateBot({ name: e.target.value })}
                className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Brand &amp; Header color
                </span>
                <div className="flex items-center gap-2 pt-1">
                  {BRAND_COLOR_OPTIONS.map((opt) => {
                    const active = opt.key === appearance.brandColorKey;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          updateAppearance({ brandColorKey: opt.key, brandColorHex: opt.hex })
                        }
                        aria-label={opt.label}
                        className={`w-7 h-7 rounded-full ${opt.bgClass} transition-transform ${
                          active ? `ring-2 ring-offset-2 ${opt.ringClass} scale-105` : 'hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Launcher icon
                </span>
                <div className="flex items-center gap-2 pt-1">
                  {(
                    [
                      { key: 'chat', label: 'Chat bubble', Icon: MessageSquare },
                      { key: 'bot', label: 'Bot avatar', Icon: Bot },
                      { key: 'support', label: 'Support headset', Icon: Headphones },
                    ] as const
                  ).map(({ key, label, Icon }) => {
                    const active = appearance.launcherIcon === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-label={label}
                        onClick={() => updateAppearance({ launcherIcon: key })}
                        className={`w-8 h-8 rounded-DEFAULT flex items-center justify-center transition-colors ${
                          active
                            ? 'border border-light-primary bg-light-primary-container text-light-primary'
                            : 'border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">
                Welcome message
              </span>
              <input
                type="text"
                value={appearance.welcomeMessage}
                onChange={(e) => updateAppearance({ welcomeMessage: e.target.value })}
                className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">
                Chat input placeholder
              </span>
              <input
                type="text"
                value={appearance.placeholder}
                onChange={(e) => updateAppearance({ placeholder: e.target.value })}
                className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface">
                Suggested questions (comma-separated)
              </span>
              <input
                type="text"
                value={appearance.suggestedQuestions}
                onChange={(e) => updateAppearance({ suggestedQuestions: e.target.value })}
                className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">Placement</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateAppearance({ placement: 'left' })}
                    className={`px-2.5 py-1.5 rounded-DEFAULT font-label text-label-sm transition-colors ${
                      appearance.placement === 'left'
                        ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                        : 'border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    Bottom-left
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAppearance({ placement: 'right' })}
                    className={`px-2.5 py-1.5 rounded-DEFAULT font-label text-label-sm transition-colors ${
                      appearance.placement === 'right'
                        ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                        : 'border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    Bottom-right
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">Appearance</span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateAppearance({ theme: 'light' })}
                    className={`px-2.5 py-1.5 rounded-DEFAULT font-label text-label-sm transition-colors ${
                      appearance.theme === 'light'
                        ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                        : 'border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    Light
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAppearance({ theme: 'dark' })}
                    className={`px-2.5 py-1.5 rounded-DEFAULT font-label text-label-sm transition-colors ${
                      appearance.theme === 'dark'
                        ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                        : 'border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    Dark
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Simulated Website Preview */}
          <div className="xl:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col min-h-[560px]">
            <div className="px-4 py-2.5 bg-light-surface-container-lowest border-b border-light-outline-variant flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" aria-hidden="true" />
              </div>
              <div className="px-3 py-1 rounded-DEFAULT bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant truncate">
                {company.websiteUrl}
              </div>
              <span className="font-label text-label-sm text-light-outline whitespace-nowrap shrink-0">
                Live Preview
              </span>
            </div>

            <div className="relative flex-1 p-6 flex flex-col justify-between bg-light-surface-container-lowest">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-4 gap-4">
                <span className="font-headline text-title-md text-light-on-surface truncate">
                  {company.name}
                </span>
                <div className="flex items-center gap-4 font-label text-label-sm text-light-on-surface-variant shrink-0">
                  <span>Freight</span>
                  <span>Tracking</span>
                  <span>Support</span>
                </div>
              </div>

              <div className="my-auto py-8 max-w-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Cold-chain freight across North America
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  Real-time temperature telemetry and customs clearance for enterprise shipments.
                </p>
              </div>

              <div
                className={`flex flex-col gap-3 w-full max-w-[330px] ${
                  appearance.placement === 'left' ? 'self-start items-start' : 'self-end items-end'
                }`}
              >
                <div className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-md overflow-hidden">
                  <div
                    className={`px-4 py-3 ${selectedColor.bgClass} text-white flex items-center justify-between gap-3`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-white text-light-on-surface flex items-center justify-center font-label text-label-sm font-semibold shrink-0">
                        {getInitials(company.name)}
                      </div>
                      <span className="font-headline text-title-md truncate">
                        {bot.name.trim() || 'AskNexa Assistant'}
                      </span>
                    </div>
                    <X className="w-4 h-4 shrink-0 opacity-90" aria-hidden="true" />
                  </div>

                  <div
                    className={`p-4 flex flex-col gap-3 ${
                      isDarkWidget ? 'bg-dark-surface' : 'bg-light-surface'
                    }`}
                  >
                    <div
                      className={`p-3 rounded-md font-body text-body-md border ${
                        isDarkWidget
                          ? 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface'
                          : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                      }`}
                    >
                      {appearance.welcomeMessage || 'Hello! How can I help?'}
                    </div>
                    {chips.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {chips.map((chip) => (
                          <span
                            key={chip}
                            className={`px-2.5 py-1 rounded-DEFAULT font-label text-label-sm ${
                              isDarkWidget
                                ? 'bg-dark-primary-container text-dark-on-primary-container'
                                : 'bg-light-primary-container text-light-on-primary-container'
                            }`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div
                    className={`px-3 py-2.5 border-t flex items-center gap-2 ${
                      isDarkWidget
                        ? 'border-dark-outline-variant bg-dark-surface-container'
                        : 'border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    <input
                      type="text"
                      readOnly
                      placeholder={appearance.placeholder || 'Type your question...'}
                      className={`flex-1 px-2.5 py-1.5 rounded-DEFAULT border font-body text-body-md ${
                        isDarkWidget
                          ? 'border-dark-outline-variant bg-dark-surface text-dark-on-surface placeholder:text-dark-outline'
                          : 'border-light-outline-variant bg-light-surface text-light-on-surface'
                      }`}
                    />
                    <Send className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                  </div>
                </div>

                <div
                  className={`w-12 h-12 rounded-full ${selectedColor.bgClass} text-white shadow-md flex items-center justify-center`}
                >
                  <LauncherGlyph className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('onboarding-3')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('onboarding-5')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span>Continue to Testing</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </OnboardingShell>
  );
}
