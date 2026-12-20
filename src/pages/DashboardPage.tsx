import { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  MessageSquare,
  Plus,
  ThumbsUp,
  Zap,
} from 'lucide-react';
import { WorkspaceShell } from '../components/WorkspaceShell';
import { useWorkspace } from '../context/WorkspaceContext';
import {
  TOP_TOPICS_30D,
  TOP_TOPICS_7D,
  VOLUME_DATA_30D,
  VOLUME_DATA_7D,
} from '../data/defaultState';

export function DashboardPage({ activeNav = 'overview' }: { activeNav?: 'overview' | 'conversations' }) {
  const { state, navigate } = useWorkspace();
  const [range, setRange] = useState<'7d' | '30d'>('7d');
  const [statusFilter, setStatusFilter] = useState<'all' | 'resolved' | 'review'>('all');
  const [selectedConvoId, setSelectedConvoId] = useState<string>(
    state.conversations[0]?.id ?? '',
  );
  const [exportDone, setExportDone] = useState(false);

  const volumeData = range === '7d' ? VOLUME_DATA_7D : VOLUME_DATA_30D;
  const topTopics = range === '7d' ? TOP_TOPICS_7D : TOP_TOPICS_30D;

  const readyDocsCount = state.documents.filter((d) => d.status === 'Ready').length;
  const totalConvoBase = range === '7d' ? 1482 : 6240;
  const extraConvos = Math.max(0, state.conversations.length - 4);
  const totalConvosDisplay = (totalConvoBase + extraConvos).toLocaleString();
  const resolutionRate = range === '7d' ? '89.2%' : '90.8%';
  const coverageDisplay =
    state.documents.length === 0
      ? '0%'
      : `${Math.min(99.2, Math.round((readyDocsCount / Math.max(state.documents.length, 1)) * 100 * 10) / 10)}%`;

  const filteredConvos = state.conversations.filter((c) =>
    statusFilter === 'all' ? true : c.status === statusFilter,
  );
  const selectedConvo =
    filteredConvos.find((c) => c.id === selectedConvoId) ??
    filteredConvos[0] ??
    state.conversations[0];

  const handleExportCsv = () => {
    const header = ['Customer', 'Page', 'Time', 'Status', 'Question', 'Answer', 'Source', 'Feedback'];
    const rows = state.conversations.map((c) =>
      [c.name, c.pageUrl, c.timeAgo, c.status, c.question, c.answer, c.source, c.feedback]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(','),
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `asknexa-report-${range}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setExportDone(true);
    setTimeout(() => setExportDone(false), 1800);
  };

  return (
    <WorkspaceShell
      activeNav={activeNav}
      headerExtras={
        <div
          className="hidden md:flex items-center bg-light-surface-container-low border border-light-outline-variant rounded-DEFAULT p-0.5"
          role="group"
          aria-label="Timeframe"
        >
          <button
            type="button"
            onClick={() => setRange('7d')}
            className={`px-3 py-1 rounded-sm font-label text-label-sm transition-colors ${
              range === '7d'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            7 days
          </button>
          <button
            type="button"
            onClick={() => setRange('30d')}
            className={`px-3 py-1 rounded-sm font-label text-label-sm transition-colors ${
              range === '30d'
                ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            30 days
          </button>
        </div>
      }
    >
      {/* Page Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Analytics &amp; Conversations
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Monitor live customer support activity, AI resolution accuracy, and cited knowledge sources.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{exportDone ? 'Report Ready' : 'Export Report'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('onboarding-3')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add Knowledge</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Row */}
      <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col justify-between gap-3 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Total Conversations
            </span>
            <span className="w-8 h-8 rounded-DEFAULT bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {totalConvosDisplay}
            </span>
            <span className="font-label text-label-sm text-success tabular-nums">+18.4%</span>
          </div>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col justify-between gap-3 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              AI Resolution Rate
            </span>
            <span className="w-8 h-8 rounded-DEFAULT bg-success-container text-success flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {resolutionRate}
            </span>
            <span className="font-label text-label-sm text-success tabular-nums">+4.1%</span>
          </div>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col justify-between gap-3 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Avg. Response Time
            </span>
            <span className="w-8 h-8 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              1.4s
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Instant reply
            </span>
          </div>
        </article>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-5 shadow-sm flex flex-col justify-between gap-3 h-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Knowledge Coverage
            </span>
            <span className="w-8 h-8 rounded-DEFAULT bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              {coverageDisplay}
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {state.documents.length} sources
            </span>
          </div>
        </article>
      </section>

      {/* Charts & Topics Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Conversation Volume
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Daily customer inquiries vs. AI-resolved conversations
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-sm bg-light-primary" aria-hidden="true" />
                <span>AI Resolved</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-sm bg-light-surface-container-highest" aria-hidden="true" />
                <span>Total</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-52 pt-4 border-b border-light-outline-variant pb-2">
            {volumeData.map((bar) => (
              <div
                key={bar.label}
                className="group relative flex flex-col items-center gap-2 h-full justify-end"
                title={`${bar.label}: ${bar.resolved}/${bar.total} resolved`}
              >
                <div className="w-full max-w-[36px] bg-light-surface-container rounded-t-sm flex items-end justify-center overflow-hidden transition-all" style={{ height: `${bar.totalPct}%` }}>
                  <div
                    className="w-full bg-light-primary rounded-t-sm transition-all duration-300 group-hover:opacity-90"
                    style={{ height: `${bar.resolvedPct}%` }}
                  />
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Top Cited Topics
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Most referenced knowledge base sections
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {topTopics.map((topic) => (
              <div key={topic.title} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-light-on-surface truncate">
                    {topic.title}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                    {topic.queries}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full ${topic.colorClass} rounded-full transition-all duration-300`}
                    style={{ width: topic.width }}
                  />
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                  Source: {topic.source}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversations & Transcript Inspector */}
      <section id="conversations" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-light-outline-variant flex items-center justify-between gap-3">
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Recent Conversations
            </h2>
            <div className="flex items-center gap-1 bg-light-surface-container-low p-0.5 rounded-DEFAULT">
              {(['all', 'resolved', 'review'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-2.5 py-1 rounded-sm font-label text-label-sm transition-colors ${
                    statusFilter === status
                      ? 'bg-light-surface-container-lowest text-light-on-surface shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {status === 'all' ? 'All' : status === 'resolved' ? 'Resolved' : 'Review'}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-light-outline-variant max-h-[420px] overflow-y-auto">
            {filteredConvos.length === 0 ? (
              <div className="p-8 text-center font-body text-body-md text-light-on-surface-variant">
                No conversations match this filter.
              </div>
            ) : (
              filteredConvos.map((c) => {
                const isSelected = selectedConvo?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedConvoId(c.id)}
                    className={`w-full text-left p-4 transition-colors flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-light-primary-container/50'
                        : 'hover:bg-light-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface truncate">
                        {c.name}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
                        {c.timeAgo}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant truncate">
                      {c.question}
                    </p>
                    <div className="flex items-center gap-2 text-label-sm min-w-0">
                      <span
                        className={`font-label font-medium shrink-0 ${
                          c.status === 'resolved' ? 'text-success' : 'text-warning'
                        }`}
                      >
                        {c.status === 'resolved' ? 'Resolved' : 'Needs Knowledge'}
                      </span>
                      <span className="text-light-outline" aria-hidden="true">·</span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                        {c.source}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Transcript Inspector */}
        {selectedConvo && (
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
                <div className="min-w-0">
                  <h3 className="font-headline text-title-lg text-light-on-surface truncate">
                    {selectedConvo.name}
                  </h3>
                  <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                    {selectedConvo.pageUrl} · {selectedConvo.timeAgo}
                  </p>
                </div>
                <span
                  className={`font-label text-label-sm font-medium shrink-0 ${
                    selectedConvo.status === 'resolved' ? 'text-success' : 'text-warning'
                  }`}
                >
                  {selectedConvo.badgeText}
                </span>
              </div>

              <div className="flex justify-end">
                <div className="max-w-lg px-4 py-3 rounded-lg bg-light-primary text-light-on-primary font-body text-body-md">
                  <p>{selectedConvo.question}</p>
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-xl p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3">
                  <p className="font-body text-body-md text-light-on-surface">
                    {selectedConvo.answer}
                  </p>
                  <div className="pt-2 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-light-primary-container text-light-on-primary-container font-mono text-mono-sm">
                      <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{selectedConvo.source}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-label text-label-sm ${
                        selectedConvo.status === 'resolved' ? 'text-success' : 'text-warning'
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{selectedConvo.feedback}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {selectedConvo.status === 'review' && (
              <div className="p-4 rounded-md bg-warning-container border border-warning/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="font-body text-body-md text-on-warning-container">
                    No matching document was found for this question. Upload regional facility details to improve coverage.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('onboarding-3')}
                  className="px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container-low shrink-0"
                >
                  Add Document
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </WorkspaceShell>
  );
}
