import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bot,
  FileText,
  Loader2,
  RotateCcw,
  Send,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { OnboardingShell } from '../components/OnboardingShell';
import { useWorkspace } from '../context/WorkspaceContext';
import { ChatApiResponse, ChatMessage } from '../types';

export function Step5TestChatbot() {
  const {
    state,
    setTestMessages,
    resetTestMessages,
    addConversation,
    navigate,
  } = useWorkspace();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const readyDocs = state.documents.filter((d) => d.status === 'Ready');
  const readinessPct =
    state.documents.length === 0
      ? 0
      : Math.min(100, Math.round((readyDocs.length / Math.max(state.documents.length, 1)) * 100));

  const scrollLog = () => {
    requestAnimationFrame(() => {
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    });
  };

  const askQuestion = async (raw: string) => {
    const q = raw.trim();
    if (!q || loading) return;
    setInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q,
      timestamp: 'Just now',
    };
    const nextHistory = [...state.testMessages, userMsg].slice(-8);
    setTestMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    scrollLog();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          botName: state.bot.name,
          companyName: state.company.name,
          companyDescription: state.company.description,
          personality: state.bot.personality,
          purpose: state.bot.purpose,
          language: state.bot.language,
          fallbackMessage: state.bot.fallbackMessage,
          showCitations: state.bot.showCitations,
          knowledgeDocs: readyDocs.map((d) => ({
            name: d.name,
            type: d.type,
            status: d.status,
            content: d.content,
          })),
          history: nextHistory
            .filter((m) => !m.isError)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as ChatApiResponse;
      if (!response.ok || data.error) {
        setTestMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text:
              data.error ||
              'Unable to reach the AI service right now. Please check your configuration.',
            isError: true,
            timestamp: 'Just now',
          },
        ]);
      } else {
        const botMsg: ChatMessage = {
          id: `b-${Date.now()}`,
          role: 'assistant',
          text: data.answer,
          foundInKnowledge: data.foundInKnowledge,
          source: data.source,
          feedback: null,
          timestamp: 'Just now',
        };
        setTestMessages((prev) => [...prev, botMsg]);

        addConversation({
          id: `c-${Date.now()}`,
          name: `${state.account.fullName} (Playground)`,
          pageUrl: `${state.company.websiteUrl.replace(/^https?:\/\//, '')}/playground`,
          timeAgo: 'Just now',
          status: data.foundInKnowledge ? 'resolved' : 'review',
          badgeText: data.foundInKnowledge ? 'Resolved with citation' : 'Needs Knowledge',
          question: q,
          answer: data.answer,
          source: data.foundInKnowledge && data.source ? data.source : 'No matching source found',
          feedback: data.foundInKnowledge ? 'Tested' : 'Flagged for review',
        });
      }
    } catch {
      setTestMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Network error while sending message to AskNexa AI.',
          isError: true,
          timestamp: 'Just now',
        },
      ]);
    } finally {
      setLoading(false);
      scrollLog();
    }
  };

  const handleFeedback = (msgId: string, vote: 'up' | 'down') => {
    setTestMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, feedback: m.feedback === vote ? null : vote } : m)),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void askQuestion(input);
  };

  return (
    <OnboardingShell
      currentStep={5}
      tip="Why this step? Verify answers and source citations before visitors see your assistant live."
    >
      <div className="w-full max-w-4xl flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-label text-label-sm text-light-primary font-medium">
              Step 5 of 6
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">
              Meet your new AI assistant.
            </h1>
          </div>
          <div className="font-label text-label-sm text-success bg-success-container text-on-success-container px-3.5 py-2 rounded-DEFAULT tabular-nums shrink-0">
            Knowledge Readiness: {readinessPct}% · {readyDocs.length} sources indexed
          </div>
        </div>

        {/* Playground Container */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Bot className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-headline text-title-md text-light-on-surface truncate">
                {state.bot.name} — Testing Playground
              </span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('onboarding-3')}
                className="font-label text-label-sm text-light-primary hover:underline"
              >
                Improve knowledge base
              </button>
              <button
                type="button"
                onClick={resetTestMessages}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface hover:bg-light-surface-container-low"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset conversation</span>
              </button>
            </div>
          </div>

          <div
            ref={logRef}
            className="p-6 flex flex-col gap-4 bg-light-surface min-h-[320px] max-h-[440px] overflow-y-auto"
          >
            {state.testMessages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div
                    key={msg.id}
                    className="self-end max-w-[80%] rounded-md rounded-tr-sm bg-light-primary text-light-on-primary p-3.5 font-body text-body-md"
                  >
                    {msg.text}
                  </div>
                );
              }

              if (msg.isError) {
                return (
                  <div
                    key={msg.id}
                    className="self-start max-w-[85%] rounded-md bg-light-error-container border border-light-error/30 p-4 flex items-start gap-3"
                  >
                    <AlertTriangle className="w-5 h-5 text-light-error shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-label text-label-lg text-light-on-error-container">
                        AI Request Failed
                      </p>
                      <p className="font-body text-body-md text-light-on-error-container mt-1">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                );
              }

              if (msg.foundInKnowledge === false) {
                return (
                  <div
                    key={msg.id}
                    className="self-start max-w-[85%] rounded-md bg-warning-container border border-warning/30 p-4 flex items-start gap-3"
                  >
                    <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <p className="font-label text-label-lg text-on-warning-container">
                        Information not found in knowledge base
                      </p>
                      <p className="font-body text-body-md text-on-warning-container">
                        {msg.text}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('onboarding-3')}
                        className="font-label text-label-sm text-on-warning-container underline mt-1 w-fit"
                      >
                        Return to Step 3: Upload Knowledge →
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div key={msg.id} className="self-start max-w-[85%] flex flex-col gap-2">
                  <div className="rounded-md rounded-tl-sm bg-light-surface-container-lowest border border-light-outline-variant p-4">
                    <p className="font-body text-body-md text-light-on-surface">{msg.text}</p>
                    {(state.bot.showCitations && msg.source) || state.bot.collectFeedback ? (
                      <div className="mt-3 pt-2.5 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                        {state.bot.showCitations && msg.source ? (
                          <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary">
                            <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Source: {msg.source}</span>
                          </span>
                        ) : (
                          <span />
                        )}
                        {state.bot.collectFeedback && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label="Helpful"
                              onClick={() => handleFeedback(msg.id, 'up')}
                              className={`p-1 rounded-sm transition-colors ${
                                msg.feedback === 'up'
                                  ? 'text-success bg-success-container'
                                  : 'text-light-outline hover:text-success'
                              }`}
                            >
                              <ThumbsUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              aria-label="Not helpful"
                              onClick={() => handleFeedback(msg.id, 'down')}
                              className={`p-1 rounded-sm transition-colors ${
                                msg.feedback === 'down'
                                  ? 'text-light-error bg-light-error-container'
                                  : 'text-light-outline hover:text-light-error'
                              }`}
                            >
                              <ThumbsDown className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {loading && (
            <div className="px-6 py-2.5 bg-light-surface border-t border-light-outline-variant flex items-center gap-2 font-label text-label-sm text-light-on-surface-variant">
              <Loader2 className="w-4 h-4 animate-spin text-light-primary" aria-hidden="true" />
              <span>Searching indexed company documents...</span>
            </div>
          )}

          <div className="p-4 bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Test questions:
              </span>
              <button
                type="button"
                disabled={loading}
                onClick={() => void askQuestion('What is our enterprise SLA response time?')}
                className="px-3 py-1 rounded-DEFAULT bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90 disabled:opacity-60"
              >
                Enterprise SLA response time?
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => void askQuestion('Do you offer weekend drone delivery?')}
                className="px-3 py-1 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container disabled:opacity-60"
              >
                Weekend drone delivery? (Test missing info)
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a customer question to test your AI assistant..."
                className="flex-1 px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 disabled:opacity-50 shrink-0"
              >
                <span>Send</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('onboarding-4')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('onboarding-6')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span>Continue to Website Integration</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </OnboardingShell>
  );
}
