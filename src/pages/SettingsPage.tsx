import React, { useState } from 'react';
import { Check, Plus, Save, Trash2, UserPlus, X } from 'lucide-react';
import { WorkspaceShell } from '../components/WorkspaceShell';
import { useWorkspace } from '../context/WorkspaceContext';
import { TeamMember } from '../types';

export function SettingsPage() {
  const {
    state,
    updateBot,
    addDomain,
    removeDomain,
    addTeamMember,
    updateTeamMemberRole,
    removeTeamMember,
  } = useWorkspace();

  const [saved, setSaved] = useState(false);
  const [newDomain, setNewDomain] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<TeamMember['role']>('Editor');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDomain.trim()) return;
    addDomain(newDomain);
    setNewDomain('');
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;
    addTeamMember({
      name: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      status: 'Invited',
    });
    setInviteName('');
    setInviteEmail('');
    setInviteRole('Editor');
    setInviteOpen(false);
  };

  return (
    <WorkspaceShell activeNav="settings">
      <div className="max-w-5xl flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Chatbot Settings &amp; Team
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Manage assistant behavior, authorized website domains, and workspace team access.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:opacity-95 transition-opacity shrink-0 whitespace-nowrap"
          >
            {saved ? (
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Save className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{saved ? 'Saved!' : 'Save Changes'}</span>
          </button>
        </div>

        {/* Section 1: General Assistant Behavior */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-5">
          <div className="pb-4 border-b border-light-outline-variant">
            <h2 className="font-headline text-title-lg text-light-on-surface">Assistant Behavior</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Configure how {state.bot.name} responds and cites your company documents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Chatbot display name
              </span>
              <input
                type="text"
                value={state.bot.name}
                onChange={(e) => updateBot({ name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-light-on-surface">
                Primary language
              </span>
              <select
                value={state.bot.language}
                onChange={(e) => updateBot({ language: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                <option value="English (US)">English (US)</option>
                <option value="English (UK)">English (UK)</option>
                <option value="German">German</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">
              Fallback message when no knowledge matches
            </span>
            <textarea
              rows={2}
              value={state.bot.fallbackMessage}
              onChange={(e) => updateBot({ fallbackMessage: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
          </label>

          <div className="pt-2 flex flex-col divide-y divide-light-outline-variant">
            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  Show source document citations
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Display links to the exact PDF or FAQ used to generate each answer.
                </p>
              </div>
              <input
                type="checkbox"
                checked={state.bot.showCitations}
                onChange={(e) => updateBot({ showCitations: e.target.checked })}
                className="w-5 h-5 rounded-sm text-light-primary border-light-outline-variant focus:ring-light-primary shrink-0"
              />
            </label>

            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  Collect customer feedback
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Allow visitors to rate answers with thumbs up or thumbs down.
                </p>
              </div>
              <input
                type="checkbox"
                checked={state.bot.collectFeedback}
                onChange={(e) => updateBot({ collectFeedback: e.target.checked })}
                className="w-5 h-5 rounded-sm text-light-primary border-light-outline-variant focus:ring-light-primary shrink-0"
              />
            </label>

            <label className="pt-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  Auto-sync updated knowledge files
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Automatically re-index the chatbot whenever new documents are uploaded.
                </p>
              </div>
              <input
                type="checkbox"
                checked={state.bot.autoSync}
                onChange={(e) => updateBot({ autoSync: e.target.checked })}
                className="w-5 h-5 rounded-sm text-light-primary border-light-outline-variant focus:ring-light-primary shrink-0"
              />
            </label>
          </div>
        </section>

        {/* Section 2: Authorized Website Domains */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <div className="pb-4 border-b border-light-outline-variant">
            <h2 className="font-headline text-title-lg text-light-on-surface">Authorized Domains</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Only websites on this list can load your AskNexa AI widget.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {state.authorizedDomains.map((domain) => (
              <span
                key={domain}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant font-mono text-mono-sm text-light-on-surface"
              >
                <span>{domain}</span>
                {state.authorizedDomains.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove ${domain}`}
                    onClick={() => removeDomain(domain)}
                    className="text-light-outline hover:text-light-error transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </span>
            ))}
          </div>

          <form onSubmit={handleAddDomain} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <input
              type="text"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="e.g., help.northstarlogistics.com"
              className="flex-1 px-3.5 py-2 rounded-DEFAULT bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-outline font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low shrink-0 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add Domain</span>
            </button>
          </form>
        </section>

        {/* Section 3: Team Members */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-light-outline-variant">
            <div>
              <h2 className="font-headline text-title-lg text-light-on-surface">Team Members</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Invite teammates to manage knowledge sources and review transcripts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInviteOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low shrink-0 whitespace-nowrap"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>Invite Member</span>
            </button>
          </div>

          <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                    Member
                  </th>
                  <th scope="col" className="px-4 py-3 font-label text-label-sm text-light-on-surface-variant font-medium">
                    Role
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
                {state.team.map((member) => (
                  <tr key={member.id} className="hover:bg-light-surface-container-low/50">
                    <td className="px-4 py-3.5">
                      <p className="font-label text-label-lg text-light-on-surface">{member.name}</p>
                      <p className="font-body text-label-sm text-light-on-surface-variant">
                        {member.email}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      {member.role === 'Owner' ? (
                        <span className="font-body text-body-md text-light-on-surface">Owner</span>
                      ) : (
                        <select
                          aria-label={`Role for ${member.name}`}
                          value={member.role}
                          onChange={(e) =>
                            updateTeamMemberRole(member.id, e.target.value as TeamMember['role'])
                          }
                          className="px-2.5 py-1 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface"
                        >
                          <option value="Editor">Editor</option>
                          <option value="Viewer">Viewer</option>
                        </select>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`font-label text-label-sm font-medium ${
                          member.status === 'Active' ? 'text-success' : 'text-light-primary'
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {member.role !== 'Owner' && (
                        <button
                          type="button"
                          onClick={() => removeTeamMember(member.id)}
                          aria-label={`Remove ${member.name}`}
                          className="inline-flex items-center justify-center p-1.5 rounded-sm text-light-outline hover:text-light-error transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Pause Assistant */}
        <section className="bg-light-surface-container-lowest border border-light-error/30 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-title-lg text-light-error">
              Pause or Remove Assistant
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Temporarily hide the widget on your website without losing your trained knowledge base.
            </p>
          </div>
          <button
            type="button"
            onClick={() => updateBot({ isPaused: !state.bot.isPaused })}
            className={`px-4 py-2.5 rounded-DEFAULT font-label text-label-lg hover:opacity-90 transition-opacity shrink-0 whitespace-nowrap ${
              state.bot.isPaused
                ? 'bg-success-container text-on-success-container'
                : 'bg-light-error-container text-light-on-error-container'
            }`}
          >
            {state.bot.isPaused ? 'Resume Chatbot' : 'Pause Chatbot'}
          </button>
        </section>
      </div>

      {/* Invite Member Modal */}
      {inviteOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-lg max-w-md w-full p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between pb-3 border-b border-light-outline-variant">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Invite Team Member
              </h2>
              <button
                type="button"
                onClick={() => setInviteOpen(false)}
                aria-label="Close modal"
                className="p-1 text-light-outline hover:text-light-on-surface"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleInviteSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">Full name</span>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Jordan Lee"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">Work email</span>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="jordan@northstarlogistics.com"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">Role</span>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as TeamMember['role'])}
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                >
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                </select>
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInviteOpen(false)}
                  className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-95"
                >
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
}
