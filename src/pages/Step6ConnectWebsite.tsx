import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Copy,
  Globe,
  Grid2x2,
  LayoutTemplate,
  Rocket,
  Terminal,
  Verified,
} from 'lucide-react';
import { OnboardingShell } from '../components/OnboardingShell';
import { toSlug, useWorkspace } from '../context/WorkspaceContext';

type PlatformKey = 'html' | 'react' | 'wp' | 'other';

export function Step6ConnectWebsite() {
  const { state, updateBot, addDomain, navigate } = useWorkspace();
  const [platform, setPlatform] = useState<PlatformKey>('html');
  const [copied, setCopied] = useState(false);
  const [activated, setActivated] = useState(false);

  const workspaceSlug = toSlug(state.company.name);
  const botSlug = toSlug(state.bot.name);
  const cleanHost = state.company.websiteUrl
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '');

  const platformData: Record<PlatformKey, { instruction: string; code: string }> = {
    html: {
      instruction: 'Paste this script just before the closing </body> tag of your HTML pages.',
      code: `<script
  src="https://cdn.asknexa.ai/widget.js"
  data-workspace="${workspaceSlug}"
  data-bot="${botSlug}"
  data-theme="${state.appearance.theme}"
  defer>
</script>`,
    },
    react: {
      instruction:
        'Install @asknexa/react-widget and render the component in your root App layout.',
      code: `import { AskNexaWidget } from '@asknexa/react-widget';

export default function App() {
  return (
    <AskNexaWidget
      workspace="${workspaceSlug}"
      bot="${botSlug}"
      theme="${state.appearance.theme}"
    />
  );
}`,
    },
    wp: {
      instruction:
        'Install the AskNexa AI WordPress plugin or add this snippet to your theme footer.',
      code: `// WordPress functions.php
add_action('wp_footer', function() {
  echo '<script src="https://cdn.asknexa.ai/widget.js" data-workspace="${workspaceSlug}" defer><\\/script>';
});`,
    },
    other: {
      instruction:
        'Add this universal tag to Google Tag Manager, Webflow, Shopify, or Squarespace custom code.',
      code: `<!-- Universal Embed (Webflow / Shopify / GTM) -->
<script src="https://cdn.asknexa.ai/widget.js" data-workspace="${workspaceSlug}" defer></script>`,
    },
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(platformData[platform].code);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleActivate = () => {
    addDomain(state.company.websiteUrl);
    updateBot({ isLive: true, isPaused: false });
    setActivated(true);
  };

  const platforms: Array<{
    key: PlatformKey;
    label: string;
    Icon: typeof Code2;
  }> = [
    { key: 'html', label: 'HTML website', Icon: Code2 },
    { key: 'react', label: 'React website', Icon: Terminal },
    { key: 'wp', label: 'WordPress', Icon: LayoutTemplate },
    { key: 'other', label: 'Other platforms', Icon: Grid2x2 },
  ];

  return (
    <OnboardingShell
      currentStep={6}
      tip="Why this step? Adding this single snippet activates your AI assistant on your live website."
    >
      <div className="w-full max-w-4xl flex flex-col gap-6">
        <div>
          <span className="font-label text-label-sm text-light-primary font-medium">
            Step 6 of 6
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">
            Bring AskNexa to your website.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2">
            Choose your website platform below and paste the generated snippet to publish{' '}
            <strong className="text-light-on-surface font-medium">{state.bot.name}</strong>.
          </p>
        </div>

        {/* Registered Website Banner */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-DEFAULT bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Authorized Website URL
              </p>
              <p className="font-headline text-title-md text-light-on-surface truncate">
                {state.company.websiteUrl}
              </p>
            </div>
          </div>
          <span className="font-label text-label-sm text-success font-medium whitespace-nowrap shrink-0">
            {activated ? 'Active & Verified' : 'Ready to embed'}
          </span>
        </div>

        {/* Platform Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {platforms.map(({ key, label, Icon }) => {
            const active = platform === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setPlatform(key)}
                className={`p-4 rounded-lg flex flex-col items-start gap-2 text-left transition-colors ${
                  active
                    ? 'border-2 border-light-primary bg-light-primary-container text-light-on-primary-container'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-headline text-title-md">{label}</span>
              </button>
            );
          })}
        </div>

        {/* Embed Code Card */}
        <div className="bg-dark-surface text-dark-on-surface rounded-lg border border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-3">
            <span className="font-label text-label-sm text-dark-on-surface-variant">
              {platformData[platform].instruction}
            </span>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 shrink-0"
            >
              {copied ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="font-mono text-mono-sm text-dark-on-surface overflow-x-auto leading-relaxed">
            <code>{platformData[platform].code}</code>
          </pre>
        </div>

        {/* Activation Banner */}
        {activated && (
          <div className="bg-success-container border border-success/30 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Verified className="w-6 h-6 text-success shrink-0" aria-hidden="true" />
              <div>
                <p className="font-headline text-title-md text-on-success-container">
                  AskNexa AI is active for {cleanHost}
                </p>
                <p className="font-body text-body-md text-on-success-container">
                  Your assistant is ready to answer customer questions with cited sources.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-success text-on-success font-label text-label-lg whitespace-nowrap hover:opacity-95 shrink-0"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('onboarding-5')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={handleActivate}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <Rocket className="w-4 h-4" aria-hidden="true" />
            <span>{activated ? 'Activated on Website' : 'Verify & Activate Chatbot'}</span>
          </button>
        </div>
      </div>
    </OnboardingShell>
  );
}
