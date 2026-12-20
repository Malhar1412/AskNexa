import React from 'react';
import { ArrowLeft, ArrowRight, Globe } from 'lucide-react';
import { OnboardingShell } from '../components/OnboardingShell';
import { getInitials, useWorkspace } from '../context/WorkspaceContext';

const INDUSTRIES = [
  'Supply Chain & Logistics',
  'B2B SaaS & Technology',
  'E-commerce & Retail',
  'Financial Services',
  'Healthcare & Wellness',
  'Education & Training',
];

const SIZES = [
  '1–10 employees',
  '11–50 employees',
  '51–250 employees',
  '251–1,000 employees',
  '1,000+ employees',
];

export function Step1CompanyProfile() {
  const { state, updateCompany, addDomain, navigate } = useWorkspace();
  const { company } = state;

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateCompany({
        logoFileName: file.name,
        logoDataUrl: typeof reader.result === 'string' ? reader.result : null,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (company.websiteUrl.trim()) {
      addDomain(company.websiteUrl);
    }
    navigate('onboarding-2');
  };

  return (
    <OnboardingShell
      currentStep={1}
      tip="Why this step? Your company profile sets the business context and authorized domain for your assistant."
    >
      <div className="w-full max-w-2xl flex flex-col gap-8">
        <div>
          <span className="font-label text-label-sm text-light-primary font-medium">
            Step 1 of 6
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface mt-1">
            Tell us about your business.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2">
            This helps AskNexa tailor your AI assistant&apos;s context and pre-configure your website embed domain.
          </p>
        </div>

        <form
          onSubmit={handleContinue}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 sm:p-8 shadow-sm flex flex-col gap-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Company name</span>
              <input
                type="text"
                value={company.name}
                onChange={(e) => updateCompany({ name: e.target.value })}
                placeholder="e.g., Northstar Logistics"
                required
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Used in workspace headers and default greetings.
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Company website URL
              </span>
              <div className="relative flex items-center">
                <Globe className="w-4 h-4 text-light-outline absolute left-3.5 pointer-events-none" aria-hidden="true" />
                <input
                  type="url"
                  value={company.websiteUrl}
                  onChange={(e) => updateCompany({ websiteUrl: e.target.value })}
                  placeholder="https://yourcompany.com"
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </div>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Where your chatbot widget will be embedded.
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Industry</span>
              <select
                value={company.industry}
                onChange={(e) => updateCompany({ industry: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                {INDUSTRIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">Company size</span>
              <select
                value={company.size}
                onChange={(e) => updateCompany({ size: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                {SIZES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">
              Company description
            </span>
            <textarea
              rows={3}
              value={company.description}
              onChange={(e) => updateCompany({ description: e.target.value })}
              placeholder="Briefly describe what your company offers and who your customers are..."
              className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
            <span className="font-body text-label-sm text-light-on-surface-variant">
              Example: &quot;We provide cloud accounting software for small retail businesses.&quot;
            </span>
          </label>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-light-on-surface">
              Company logo upload
            </span>
            <div className="border border-dashed border-light-outline-variant rounded-md p-4 bg-light-surface flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                {company.logoDataUrl ? (
                  <img
                    src={company.logoDataUrl}
                    alt={`${company.name} logo`}
                    className="w-11 h-11 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-DEFAULT bg-light-primary-container text-light-primary flex items-center justify-center font-headline text-title-md shrink-0">
                    {getInitials(company.name)}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-label text-label-lg text-light-on-surface truncate">
                    {company.logoFileName}
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">
                    PNG, JPG, or SVG · Max 2 MB
                  </p>
                </div>
              </div>
              <label className="cursor-pointer px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface hover:bg-light-surface-container-low whitespace-nowrap shrink-0">
                <span>Replace Logo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-light-outline-variant flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate('verify')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              <span>Continue to Chatbot Setup</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </OnboardingShell>
  );
}
