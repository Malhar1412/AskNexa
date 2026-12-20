import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileText,
  HelpCircle,
  Loader2,
  Palette,
  PlayCircle,
  Send,
  ShieldCheck,
  Upload,
  Verified,
  AlertTriangle,
} from 'lucide-react';
import { useWorkspace, toSlug } from '../context/WorkspaceContext';
import { BrandMark } from '../components/BrandMark';
import { ChatApiResponse } from '../types';

interface HeroMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  source?: string;
  isError?: boolean;
}

export function LandingPage() {
  const { state, navigate } = useWorkspace();
  const [heroMessages, setHeroMessages] = useState<HeroMessage[]>([
    {
      id: 'h-init',
      sender: 'bot',
      text: 'Hi there! Ask me anything about our shipping timelines, enterprise SLAs, or return policies.',
    },
  ]);
  const [heroInput, setHeroInput] = useState('');
  const [heroLoading, setHeroLoading] = useState(false);
  const [demoTab, setDemoTab] = useState<'html' | 'react' | 'wp'>('html');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const logRef = useRef<HTMLDivElement>(null);

  const workspaceSlug = toSlug(state.company.name);
  const readyDocs = state.documents.filter((d) => d.status === 'Ready');

  const demoSnippets: Record<'html' | 'react' | 'wp', string> = {
    html: `<!-- Paste before </body> on your website -->
<script
  src="https://cdn.asknexa.ai/widget.js"
  data-workspace="${workspaceSlug}"
  data-theme="${state.appearance.theme}"
  defer>
</script>`,
    react: `// Install: npm install @asknexa/react-widget
import { AskNexaWidget } from '@asknexa/react-widget';

export function App() {
  return <AskNexaWidget workspace="${workspaceSlug}" theme="${state.appearance.theme}" />;
}`,
    wp: `// Add to your WordPress theme footer.php or AskNexa Plugin
add_action('wp_footer', function() {
  echo '<script src="https://cdn.asknexa.ai/widget.js" data-workspace="${workspaceSlug}" defer><\\/script>';
});`,
  };

  const scrollLogToBottom = () => {
    requestAnimationFrame(() => {
      if (logRef.current) {
        logRef.current.scrollTop = logRef.current.scrollHeight;
      }
    });
  };

  const askHeroQuestion = async (rawQuestion: string) => {
    const q = rawQuestion.trim();
    if (!q || heroLoading) return;
    setHeroInput('');
    const userMsg: HeroMessage = { id: `u-${Date.now()}`, sender: 'user', text: q };
    setHeroMessages((prev) => [...prev, userMsg]);
    setHeroLoading(true);
    scrollLogToBottom();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          botName: 'Nexa Support',
          companyName: state.company.name,
          companyDescription: state.company.description,
          personality: state.bot.personality,
          purpose: state.bot.purpose,
          language: state.bot.language,
          fallbackMessage: state.bot.fallbackMessage,
          knowledgeDocs: readyDocs.map((d) => ({
            name: d.name,
            type: d.type,
            status: d.status,
            content: d.content,
          })),
        }),
      });

      const data = (await response.json()) as ChatApiResponse;
      if (!response.ok || data.error) {
        setHeroMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            sender: 'bot',
            text: data.error || 'Could not reach the AI service right now. Please try again.',
            isError: true,
          },
        ]);
      } else {
        setHeroMessages((prev) => [
          ...prev,
          {
            id: `b-${Date.now()}`,
            sender: 'bot',
            text: data.answer,
            source: data.foundInKnowledge && data.source ? data.source : undefined,
          },
        ]);
      }
    } catch {
      setHeroMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'bot',
          text: 'Network error while contacting AskNexa AI. Please try again.',
          isError: true,
        },
      ]);
    } finally {
      setHeroLoading(false);
      scrollLogToBottom();
    }
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void askHeroQuestion(heroInput);
  };

  const faqs = [
    {
      q: 'Do I need coding or AI expertise to set up AskNexa AI?',
      a: 'No. Our 6-step onboarding wizard guides you through uploading documents, customizing your widget, testing answers, and copying a ready-to-use embed snippet.',
    },
    {
      q: 'What happens if a customer asks something not in my documents?',
      a: 'AskNexa stays grounded in your uploaded knowledge base. When relevant information is missing, it avoids guessing and alerts your team so you can add the missing topic.',
    },
    {
      q: 'Which document formats can I upload?',
      a: 'You can upload PDF, DOCX, and TXT files, paste raw text directly, or add structured FAQ question-and-answer pairs.',
    },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <BrandMark onClick={() => navigate('landing')} />

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            <button
              type="button"
              onClick={() => scrollToSection('product')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Product
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('pricing')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('login')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface px-3 py-2 rounded-DEFAULT transition-colors whitespace-nowrap shrink-0"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => navigate('register')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Get Started Free</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="product" className="py-16 lg:py-20 border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5 mb-14">
              <p className="font-label text-label-sm text-light-primary">
                Your knowledge · Intelligent conversations
              </p>
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Turn Your Business Knowledge Into Intelligent Conversations.
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
                Create an AI chatbot trained on your company&apos;s knowledge and deploy it on your website in minutes. No coding required.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('register')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  <span>Create Your AI Chatbot</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('how-it-works')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>See How It Works</span>
                </button>
              </div>
            </div>

            {/* Interactive Chatbot Preview + Modern Dashboard Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 7 cols: Workspace Readiness Card */}
              <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-3.5 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant shrink-0" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant shrink-0" aria-hidden="true" />
                    <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant shrink-0" aria-hidden="true" />
                    <span className="ml-2 font-label text-label-sm text-light-on-surface-variant truncate">
                      AskNexa Workspace — Knowledge &amp; Readiness
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-success whitespace-nowrap shrink-0">
                    {state.bot.isPaused ? 'Paused' : 'Assistant Live'}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                      <p className="font-label text-label-sm text-light-on-surface-variant">Indexed Sources</p>
                      <p className="font-headline text-headline-md text-light-on-surface mt-1 tabular-nums">
                        {readyDocs.length} files
                      </p>
                    </div>
                    <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                      <p className="font-label text-label-sm text-light-on-surface-variant">Knowledge Readiness</p>
                      <p className="font-headline text-headline-md text-success mt-1 tabular-nums">Ready</p>
                    </div>
                    <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                      <p className="font-label text-label-sm text-light-on-surface-variant">Source Citations</p>
                      <p className="font-headline text-headline-md text-light-on-surface mt-1 tabular-nums">
                        {state.bot.showCitations ? 'Enabled' : 'Disabled'}
                      </p>
                    </div>
                  </div>

                  <div className="border border-light-outline-variant rounded-md overflow-hidden">
                    <div className="px-4 py-2.5 bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
                      <span className="font-label text-label-sm text-light-on-surface">
                        Trained Company Documents
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('onboarding-3')}
                        className="font-label text-label-sm text-light-primary hover:underline"
                      >
                        Manage sources
                      </button>
                    </div>
                    <div className="divide-y divide-light-outline-variant">
                      {state.documents.slice(0, 3).map((doc) => (
                        <div key={doc.id} className="px-4 py-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {doc.type === 'FAQ' ? (
                              <HelpCircle className="w-4 h-4 text-brand-violet shrink-0" aria-hidden="true" />
                            ) : (
                              <FileText className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                            )}
                            <span className="font-body text-body-md text-light-on-surface truncate">
                              {doc.name}
                            </span>
                          </div>
                          <span
                            className={`font-label text-label-sm shrink-0 ${
                              doc.status === 'Ready'
                                ? 'text-success'
                                : doc.status === 'Failed'
                                  ? 'text-light-error'
                                  : 'text-light-primary'
                            }`}
                          >
                            {doc.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-2 flex items-center justify-between gap-4 border-t border-light-outline-variant">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Active workspace: {state.company.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('dashboard')}
                      className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary hover:underline"
                    >
                      <span>Open Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 5 cols: Live Interactive Chatbot Preview */}
              <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-4 bg-light-primary text-light-on-primary flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <Bot className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-headline text-title-md truncate">Nexa Support</p>
                      <p className="font-label text-label-sm opacity-90 truncate">
                        Interactive preview · Try a question
                      </p>
                    </div>
                  </div>
                  <span className="font-label text-label-sm opacity-95 shrink-0">Live</span>
                </div>

                <div
                  ref={logRef}
                  className="p-5 flex-1 flex flex-col gap-3.5 bg-light-surface overflow-y-auto min-h-[260px] max-h-[340px]"
                >
                  {heroMessages.map((msg) =>
                    msg.sender === 'user' ? (
                      <div
                        key={msg.id}
                        className="self-end max-w-[85%] rounded-md rounded-tr-sm bg-light-primary text-light-on-primary p-3"
                      >
                        <p className="font-body text-body-md">{msg.text}</p>
                      </div>
                    ) : msg.isError ? (
                      <div
                        key={msg.id}
                        className="self-start max-w-[88%] rounded-md bg-light-error-container border border-light-error/30 p-3.5 flex items-start gap-2.5"
                      >
                        <AlertTriangle className="w-4 h-4 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                        <p className="font-body text-label-sm text-light-on-error-container">{msg.text}</p>
                      </div>
                    ) : (
                      <div
                        key={msg.id}
                        className="self-start max-w-[88%] rounded-md rounded-tl-sm bg-light-surface-container-lowest border border-light-outline-variant p-3.5"
                      >
                        <p className="font-body text-body-md text-light-on-surface">{msg.text}</p>
                        {msg.source && (
                          <div className="mt-2 pt-2 border-t border-light-outline-variant flex items-center gap-1.5 font-label text-label-sm text-light-primary">
                            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span className="truncate">Source: {msg.source}</span>
                          </div>
                        )}
                      </div>
                    ),
                  )}
                  {heroLoading && (
                    <div className="self-start flex items-center gap-2 px-3 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm text-light-on-surface-variant">
                      <Loader2 className="w-4 h-4 animate-spin text-light-primary" aria-hidden="true" />
                      <span>Searching company knowledge...</span>
                    </div>
                  )}
                </div>

                <div className="px-4 py-3 bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col gap-2.5">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={heroLoading}
                      onClick={() => void askHeroQuestion('What is your enterprise SLA response time?')}
                      className="px-2.5 py-1 rounded-DEFAULT bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                    >
                      Enterprise SLA response time?
                    </button>
                    <button
                      type="button"
                      disabled={heroLoading}
                      onClick={() => void askHeroQuestion('How do returns work after 30 days?')}
                      className="px-2.5 py-1 rounded-DEFAULT bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90 transition-opacity disabled:opacity-60"
                    >
                      Returns after 30 days?
                    </button>
                  </div>
                  <form onSubmit={handleHeroSubmit} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={heroInput}
                      onChange={(e) => setHeroInput(e.target.value)}
                      placeholder="Ask a question..."
                      className="flex-1 px-3 py-2 rounded-DEFAULT bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={heroLoading || !heroInput.trim()}
                      aria-label="Send message"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-DEFAULT bg-light-primary text-light-on-primary hover:opacity-95 transition-opacity disabled:opacity-50 shrink-0"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 lg:py-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                From company docs to live website assistant in three steps
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-3">
                Our guided onboarding walks your team through setup, training, and deployment with zero technical configuration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="p-6 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-3 h-full">
                <div className="w-10 h-10 rounded-DEFAULT bg-light-primary-container text-light-primary flex items-center justify-center">
                  <Upload className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">1. Upload Knowledge</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Drag and drop PDFs, DOCX guides, TXT files, pasted policies, or manual FAQs. AskNexa indexes them automatically.
                </p>
              </article>

              <article className="p-6 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-3 h-full">
                <div className="w-10 h-10 rounded-DEFAULT bg-light-secondary-container text-brand-violet flex items-center justify-center">
                  <Palette className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">2. Customize Chatbot</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Set your assistant&apos;s tone, brand colors, logo, welcome greeting, and suggested questions with an instant live preview.
                </p>
              </article>

              <article className="p-6 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-3 h-full">
                <div className="w-10 h-10 rounded-DEFAULT bg-success-container text-success flex items-center justify-center">
                  <Code2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">3. Connect Website</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Copy your tailored embed snippet for HTML, React, WordPress, or any CMS and publish your assistant immediately.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-16 lg:py-20 bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Built for accuracy, brand control, and enterprise trust
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <Brain className="w-6 h-6 text-light-primary" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-light-on-surface">AI-powered answers</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Understands natural multi-part customer questions and responds in your chosen tone and language.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <BookOpen className="w-6 h-6 text-light-primary" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-light-on-surface">Document training</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Train on PDF, DOCX, TXT, pasted text, and curated FAQs with real-time processing status tracking.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <Code2 className="w-6 h-6 text-light-primary" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-light-on-surface">Website integration</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  One-click embed snippets tailored for HTML, React, WordPress, and custom web applications.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full">
                <Verified className="w-6 h-6 text-brand-violet" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-light-on-surface">Source references</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Every response cites the exact company document used, and clearly warns when information is missing.
                </p>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-3 h-full md:col-span-2 lg:col-span-2">
                <ShieldCheck className="w-6 h-6 text-success" aria-hidden="true" />
                <h3 className="font-headline text-title-lg text-light-on-surface">Secure company data</h3>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                  Your uploaded knowledge base stays isolated to your workspace, encrypted in transit and at rest, and is never used to train external public models.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Website Integration Demonstration */}
        <section className="py-16 lg:py-20 bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Deploy on any website with a single snippet
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Switch between HTML, React, and WordPress instructions during onboarding and paste your script once.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('onboarding-1')}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline"
                >
                  <span>Start guided setup</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-dark-surface text-dark-on-surface rounded-lg border border-dark-outline-variant p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-dark-outline-variant pb-3 mb-4 gap-3">
                <div className="flex items-center gap-2">
                  {(['html', 'react', 'wp'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setDemoTab(tab)}
                      className={`px-3 py-1 rounded-DEFAULT font-label text-label-sm transition-colors ${
                        demoTab === tab
                          ? 'bg-brand-indigo text-light-on-primary'
                          : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      {tab === 'html' ? 'HTML' : tab === 'react' ? 'React' : 'WordPress'}
                    </button>
                  ))}
                </div>
                <span className="font-label text-label-sm text-dark-outline whitespace-nowrap">
                  No dependencies
                </span>
              </div>
              <pre className="font-mono text-mono-sm text-dark-on-surface overflow-x-auto leading-relaxed">
                <code>{demoSnippets[demoTab]}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 lg:py-20 bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Simple plans that scale with your support volume
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">Starter</h3>
                  <p className="font-headline text-headline-lg text-light-on-surface mt-2 tabular-nums">
                    $0 <span className="font-body text-body-md text-light-on-surface-variant">/ month</span>
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                    Test the full onboarding wizard and deploy on one site.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('register')}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  Get Started Free
                </button>
              </article>

              <article className="p-6 rounded-lg bg-light-surface-container-lowest border-2 border-light-primary flex flex-col justify-between gap-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-title-lg text-light-on-surface">Growth</h3>
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Most Popular
                    </span>
                  </div>
                  <p className="font-headline text-headline-lg text-light-on-surface mt-2 tabular-nums">
                    $49 <span className="font-body text-body-md text-light-on-surface-variant">/ month</span>
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                    Unlimited knowledge documents, custom branding, and source citations.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('register')}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
                >
                  Create Your AI Chatbot
                </button>
              </article>

              <article className="p-6 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">Enterprise</h3>
                  <p className="font-headline text-headline-lg text-light-on-surface mt-2">Custom</p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                    Dedicated workspace isolation, SSO, and multi-domain deployment.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('register')}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors"
                >
                  Request Enterprise Trial
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20 bg-light-surface-container-lowest">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mb-8">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left font-headline text-title-md text-light-on-surface"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-outline shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="font-body text-body-md text-light-on-surface-variant mt-3">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-light-surface border-t border-light-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-headline text-title-md text-light-on-surface">AskNexa AI</span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Your knowledge. Intelligent conversations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-label text-label-sm text-light-on-surface-variant">
            <button type="button" onClick={() => scrollToSection('product')} className="hover:text-light-on-surface">
              Product
            </button>
            <button type="button" onClick={() => scrollToSection('how-it-works')} className="hover:text-light-on-surface">
              How It Works
            </button>
            <button type="button" onClick={() => scrollToSection('features')} className="hover:text-light-on-surface">
              Features
            </button>
            <button type="button" onClick={() => scrollToSection('pricing')} className="hover:text-light-on-surface">
              Pricing
            </button>
            <button type="button" onClick={() => navigate('login')} className="hover:text-light-on-surface">
              Login
            </button>
            <span>© 2026 AskNexa AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
