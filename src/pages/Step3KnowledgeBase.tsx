import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardPaste,
  CloudUpload,
  FileText,
  FileType,
  HelpCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import { OnboardingShell } from '../components/OnboardingShell';
import { useWorkspace } from '../context/WorkspaceContext';
import { DocType, KnowledgeDoc } from '../types';

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function inferDocType(fileName: string): DocType {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.pdf')) return 'PDF';
  if (lower.endsWith('.doc') || lower.endsWith('.docx')) return 'DOCX';
  if (lower.endsWith('.faq')) return 'FAQ';
  return 'TXT';
}

export function Step3KnowledgeBase() {
  const { state, addDocument, updateDocument, removeDocument, navigate } = useWorkspace();
  const [dragging, setDragging] = useState(false);
  const [modalMode, setModalMode] = useState<'faq' | 'text' | null>(null);
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteBody, setPasteBody] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readyCount = state.documents.filter((d) => d.status === 'Ready').length;
  const failedCount = state.documents.filter((d) => d.status === 'Failed').length;
  const processingCount = state.documents.filter(
    (d) => d.status === 'Uploading' || d.status === 'Processing',
  ).length;
  const totalCount = state.documents.length;
  const overallPct = totalCount === 0 ? 0 : Math.round((readyCount / totalCount) * 100);

  const simulateIndexing = (id: string) => {
    setTimeout(() => {
      updateDocument(id, { status: 'Processing', progress: 72 });
    }, 550);
    setTimeout(() => {
      updateDocument(id, { status: 'Ready', progress: 100 });
    }, 1250);
  };

  const ingestFile = (file: File) => {
    const id = `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const type = inferDocType(file.name);
    const isReadableText =
      file.type.startsWith('text/') ||
      /\.(txt|md|csv|json)$/i.test(file.name);

    const createRecord = (content: string) => {
      const newDoc: KnowledgeDoc = {
        id,
        name: file.name,
        type,
        size: formatBytes(file.size || 24000),
        progress: 35,
        status: 'Uploading',
        content,
        uploadedAt: new Date().toISOString().slice(0, 10),
      };
      addDocument(newDoc);
      simulateIndexing(id);
    };

    if (isReadableText) {
      const reader = new FileReader();
      reader.onload = () => {
        createRecord(typeof reader.result === 'string' ? reader.result.slice(0, 10000) : '');
      };
      reader.readAsText(file);
    } else {
      createRecord(
        `Uploaded company source "${file.name}" (${type}, ${formatBytes(file.size)}). Metadata indexed and available for citation in ${state.company.name}'s knowledge base.`,
      );
    }
  };

  const addQuickSample = (name: string, type: DocType, size: string, content: string) => {
    const id = `doc-${Date.now()}`;
    addDocument({
      id,
      name,
      type,
      size,
      progress: 40,
      status: 'Uploading',
      content,
      uploadedAt: new Date().toISOString().slice(0, 10),
    });
    simulateIndexing(id);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files);
    files.forEach(ingestFile);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    files.forEach(ingestFile);
    e.target.value = '';
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQuestion.trim() || !faqAnswer.trim()) return;
    const id = `doc-${Date.now()}`;
    addDocument({
      id,
      name: `FAQ_${faqQuestion.trim().slice(0, 28).replace(/[^a-zA-Z0-9]+/g, '_')}.faq`,
      type: 'FAQ',
      size: formatBytes(faqQuestion.length + faqAnswer.length),
      progress: 50,
      status: 'Processing',
      content: `Question: ${faqQuestion.trim()}\nAnswer: ${faqAnswer.trim()}`,
      uploadedAt: new Date().toISOString().slice(0, 10),
    });
    setTimeout(() => updateDocument(id, { status: 'Ready', progress: 100 }), 750);
    setFaqQuestion('');
    setFaqAnswer('');
    setModalMode(null);
  };

  const handleSaveText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasteTitle.trim() || !pasteBody.trim()) return;
    const id = `doc-${Date.now()}`;
    addDocument({
      id,
      name: `${pasteTitle.trim().replace(/[^a-zA-Z0-9_-]+/g, '_')}.txt`,
      type: 'Text',
      size: formatBytes(pasteBody.length),
      progress: 50,
      status: 'Processing',
      content: pasteBody.trim(),
      uploadedAt: new Date().toISOString().slice(0, 10),
    });
    setTimeout(() => updateDocument(id, { status: 'Ready', progress: 100 }), 750);
    setPasteTitle('');
    setPasteBody('');
    setModalMode(null);
  };

  const retryFailedDoc = (doc: KnowledgeDoc) => {
    updateDocument(doc.id, {
      status: 'Processing',
      progress: 60,
      content:
        doc.content ||
        `Re-processed OCR content from ${doc.name}. Archived policy summaries indexed for reference.`,
    });
    setTimeout(() => updateDocument(doc.id, { status: 'Ready', progress: 100 }), 1000);
  };

  return (
    <OnboardingShell
      currentStep={3}
      tip="AskNexa uses these documents to generate accurate, cited answers grounded in your business policies."
    >
      <div className="w-full max-w-4xl flex flex-col gap-6">
        <div>
          <span className="font-label text-label-sm text-light-primary font-medium">
            Step 3 of 6
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">
            Teach your chatbot about your business.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2">
            AskNexa reads your uploaded documents and FAQs so your assistant only gives relevant, accurate answers based on your company&apos;s real information.
          </p>
        </div>

        {/* Knowledge Source Options */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() =>
              addQuickSample(
                'Shipping_Zones_2026.pdf',
                'PDF',
                '1.8 MB',
                'Zone 1 (Midwest): 1–2 day ground delivery. Zone 2 (East/West Coast): 3–4 day refrigerated LTL transit. Express overnight air freight is available for medical cold-chain cargo.',
              )
            }
            className="p-3.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex flex-col items-center gap-2 text-center transition-colors"
          >
            <FileType className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface">Upload PDF</span>
          </button>
          <button
            type="button"
            onClick={() =>
              addQuickSample(
                'Customs_Checklist.docx',
                'DOCX',
                '840 KB',
                'Cross-border shipments require: (1) Commercial Invoice, (2) Packing List, (3) HS Tariff Codes, and (4) Cold-chain temperature manifest signed at pickup.',
              )
            }
            className="p-3.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex flex-col items-center gap-2 text-center transition-colors"
          >
            <FileText className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface">Upload DOCX</span>
          </button>
          <button
            type="button"
            onClick={() =>
              addQuickSample(
                'Support_Hours.txt',
                'TXT',
                '42 KB',
                'Live phone & email support runs Monday–Friday 6:00 AM – 8:00 PM CT, and Saturdays 7:00 AM – 1:00 PM CT. Enterprise SLA emergency dispatch is staffed 24/7/365.',
              )
            }
            className="p-3.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex flex-col items-center gap-2 text-center transition-colors"
          >
            <FileText className="w-5 h-5 text-light-primary" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface">Upload TXT</span>
          </button>
          <button
            type="button"
            onClick={() => setModalMode('faq')}
            className="p-3.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex flex-col items-center gap-2 text-center transition-colors"
          >
            <HelpCircle className="w-5 h-5 text-brand-violet" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface">Add FAQs</span>
          </button>
          <button
            type="button"
            onClick={() => setModalMode('text')}
            className="col-span-2 sm:col-span-1 p-3.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary flex flex-col items-center gap-2 text-center transition-colors"
          >
            <ClipboardPaste className="w-5 h-5 text-brand-violet" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface">Paste Text</span>
          </button>
        </div>

        {/* Drag-and-Drop Area */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg bg-light-surface-container-lowest p-8 text-center flex flex-col items-center gap-3 transition-colors ${
            dragging ? 'border-light-primary bg-light-primary-container/30' : 'border-light-outline-variant hover:border-light-primary'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
            <CloudUpload className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="font-headline text-title-md text-light-on-surface">
              Drag and drop your PDF, DOCX, or TXT files here
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Up to 25 MB per file · Encrypted and isolated to your workspace
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt,.md,.csv,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-1 px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
          >
            Browse Files
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
            <div>
              <p className="font-label text-label-lg text-light-on-surface tabular-nums">
                Knowledge processing: {readyCount} of {totalCount} sources ready
              </p>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                {processingCount > 0 ? `${processingCount} indexing · ` : ''}
                {failedCount > 0
                  ? `${failedCount} failed file needs attention or removal.`
                  : 'All active sources are indexed and ready for testing.'}
              </p>
            </div>
          </div>
          <div className="w-full sm:w-44 h-2 rounded-full bg-light-surface-container-high overflow-hidden">
            <div
              className="h-full bg-success rounded-full transition-all duration-300"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>

        {/* Documents Table */}
        <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                  File name
                </th>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                  File type
                </th>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                  File size
                </th>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                  Progress
                </th>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {state.documents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center font-body text-body-md text-light-on-surface-variant">
                    No documents uploaded yet. Upload a file or add an FAQ to train your assistant.
                  </td>
                </tr>
              ) : (
                state.documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-light-surface-container-low/50 transition-colors">
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface max-w-[260px] truncate">
                      {doc.name}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface-variant">
                      {doc.type}
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {doc.size}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="w-24 h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            doc.status === 'Ready'
                              ? 'bg-success'
                              : doc.status === 'Failed'
                                ? 'bg-light-error'
                                : doc.status === 'Uploading'
                                  ? 'bg-brand-violet'
                                  : 'bg-light-primary'
                          }`}
                          style={{ width: `${doc.progress}%` }}
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`font-label text-label-sm font-medium ${
                          doc.status === 'Ready'
                            ? 'text-success'
                            : doc.status === 'Failed'
                              ? 'text-light-error'
                              : doc.status === 'Uploading'
                                ? 'text-brand-violet'
                                : 'text-light-primary'
                        }`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-3">
                        {doc.status === 'Failed' && (
                          <button
                            type="button"
                            onClick={() => retryFailedDoc(doc)}
                            className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary hover:underline"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Retry</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeDocument(doc.id)}
                          className={`font-label text-label-sm hover:underline ${
                            doc.status === 'Failed'
                              ? 'text-light-error'
                              : 'text-light-outline hover:text-light-error'
                          }`}
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('onboarding-2')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('onboarding-4')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span>Continue to Customization</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Add FAQ / Paste Text Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-lg max-w-lg w-full p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                {modalMode === 'faq' ? 'Add FAQ Pair' : 'Paste Company Text'}
              </h2>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close modal"
                className="p-1 rounded-sm text-light-outline hover:text-light-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalMode === 'faq' ? (
              <form onSubmit={handleSaveFaq} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Question</span>
                  <input
                    type="text"
                    required
                    value={faqQuestion}
                    onChange={(e) => setFaqQuestion(e.target.value)}
                    placeholder="e.g., Do you offer weekend cold-chain pickup?"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">Answer</span>
                  <textarea
                    rows={4}
                    required
                    value={faqAnswer}
                    onChange={(e) => setFaqAnswer(e.target.value)}
                    placeholder="Provide the verified answer your chatbot should cite..."
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  />
                </label>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    Index FAQ
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSaveText} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Document title
                  </span>
                  <input
                    type="text"
                    required
                    value={pasteTitle}
                    onChange={(e) => setPasteTitle(e.target.value)}
                    placeholder="e.g., Rotterdam_Facility_Policy"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Policy or knowledge content
                  </span>
                  <textarea
                    rows={5}
                    required
                    value={pasteBody}
                    onChange={(e) => setPasteBody(e.target.value)}
                    placeholder="Paste policies, SOPs, product specs, or pricing guidelines..."
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                  />
                </label>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalMode(null)}
                    className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95"
                  >
                    Save &amp; Index
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </OnboardingShell>
  );
}
