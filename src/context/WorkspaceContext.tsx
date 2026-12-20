import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AppRoute,
  AppearanceConfig,
  BotConfig,
  ChatMessage,
  CompanyProfile,
  ConversationRecord,
  KnowledgeDoc,
  TeamMember,
  WorkspaceState,
} from '../types';
import { DEFAULT_WORKSPACE_STATE } from '../data/defaultState';

const STORAGE_KEY = 'asknexa_workspace_state_v1';

const ROUTE_TO_HASH: Record<AppRoute, string> = {
  landing: '#/',
  register: '#/register',
  login: '#/login',
  verify: '#/verify',
  'onboarding-1': '#/onboarding/1',
  'onboarding-2': '#/onboarding/2',
  'onboarding-3': '#/onboarding/3',
  'onboarding-4': '#/onboarding/4',
  'onboarding-5': '#/onboarding/5',
  'onboarding-6': '#/onboarding/6',
  dashboard: '#/dashboard',
  conversations: '#/dashboard/conversations',
  settings: '#/settings',
};

function parseRouteFromHash(hash: string): AppRoute {
  const clean = hash.replace(/^#/, '') || '/';
  const match = (Object.entries(ROUTE_TO_HASH) as Array<[AppRoute, string]>).find(
    ([, h]) => h.replace(/^#/, '') === clean,
  );
  return match ? match[0] : 'landing';
}

function loadInitialState(): WorkspaceState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_WORKSPACE_STATE;
    const parsed = JSON.parse(raw) as Partial<WorkspaceState>;
    return {
      ...DEFAULT_WORKSPACE_STATE,
      ...parsed,
      account: { ...DEFAULT_WORKSPACE_STATE.account, ...(parsed.account ?? {}) },
      company: { ...DEFAULT_WORKSPACE_STATE.company, ...(parsed.company ?? {}) },
      bot: { ...DEFAULT_WORKSPACE_STATE.bot, ...(parsed.bot ?? {}) },
      appearance: { ...DEFAULT_WORKSPACE_STATE.appearance, ...(parsed.appearance ?? {}) },
      documents: Array.isArray(parsed.documents)
        ? parsed.documents
        : DEFAULT_WORKSPACE_STATE.documents,
      authorizedDomains: Array.isArray(parsed.authorizedDomains)
        ? parsed.authorizedDomains
        : DEFAULT_WORKSPACE_STATE.authorizedDomains,
      team: Array.isArray(parsed.team) ? parsed.team : DEFAULT_WORKSPACE_STATE.team,
      conversations: Array.isArray(parsed.conversations)
        ? parsed.conversations
        : DEFAULT_WORKSPACE_STATE.conversations,
      testMessages: Array.isArray(parsed.testMessages)
        ? parsed.testMessages
        : DEFAULT_WORKSPACE_STATE.testMessages,
    };
  } catch {
    return DEFAULT_WORKSPACE_STATE;
  }
}

interface WorkspaceContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  state: WorkspaceState;
  updateAccount: (patch: Partial<WorkspaceState['account']>) => void;
  updateCompany: (patch: Partial<CompanyProfile>) => void;
  updateBot: (patch: Partial<BotConfig>) => void;
  updateAppearance: (patch: Partial<AppearanceConfig>) => void;
  addDocument: (doc: KnowledgeDoc) => void;
  updateDocument: (id: string, patch: Partial<KnowledgeDoc>) => void;
  removeDocument: (id: string) => void;
  addDomain: (domain: string) => void;
  removeDomain: (domain: string) => void;
  addTeamMember: (member: Omit<TeamMember, 'id'>) => void;
  updateTeamMemberRole: (id: string, role: TeamMember['role']) => void;
  removeTeamMember: (id: string) => void;
  addConversation: (record: ConversationRecord) => void;
  setTestMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  resetTestMessages: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash(window.location.hash) : 'landing',
  );
  const [state, setState] = useState<WorkspaceState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const targetHash = ROUTE_TO_HASH[next];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    if (next === 'conversations') {
      requestAnimationFrame(() => {
        document.getElementById('conversations')?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const updateAccount = useCallback((patch: Partial<WorkspaceState['account']>) => {
    setState((prev) => ({ ...prev, account: { ...prev.account, ...patch } }));
  }, []);

  const updateCompany = useCallback((patch: Partial<CompanyProfile>) => {
    setState((prev) => ({ ...prev, company: { ...prev.company, ...patch } }));
  }, []);

  const updateBot = useCallback((patch: Partial<BotConfig>) => {
    setState((prev) => ({ ...prev, bot: { ...prev.bot, ...patch } }));
  }, []);

  const updateAppearance = useCallback((patch: Partial<AppearanceConfig>) => {
    setState((prev) => ({ ...prev, appearance: { ...prev.appearance, ...patch } }));
  }, []);

  const addDocument = useCallback((doc: KnowledgeDoc) => {
    setState((prev) => ({ ...prev, documents: [doc, ...prev.documents] }));
  }, []);

  const updateDocument = useCallback((id: string, patch: Partial<KnowledgeDoc>) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.map((d) => (d.id === id ? { ...d, ...patch } : d)),
    }));
  }, []);

  const removeDocument = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      documents: prev.documents.filter((d) => d.id !== id),
    }));
  }, []);

  const addDomain = useCallback((domain: string) => {
    const cleaned = domain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');
    if (!cleaned) return;
    setState((prev) =>
      prev.authorizedDomains.includes(cleaned)
        ? prev
        : { ...prev, authorizedDomains: [...prev.authorizedDomains, cleaned] },
    );
  }, []);

  const removeDomain = useCallback((domain: string) => {
    setState((prev) => ({
      ...prev,
      authorizedDomains: prev.authorizedDomains.filter((d) => d !== domain),
    }));
  }, []);

  const addTeamMember = useCallback((member: Omit<TeamMember, 'id'>) => {
    const id = `mem-${Date.now()}`;
    setState((prev) => ({ ...prev, team: [...prev.team, { ...member, id }] }));
  }, []);

  const updateTeamMemberRole = useCallback((id: string, role: TeamMember['role']) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === id ? { ...m, role } : m)),
    }));
  }, []);

  const removeTeamMember = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.filter((m) => m.id !== id),
    }));
  }, []);

  const addConversation = useCallback((record: ConversationRecord) => {
    setState((prev) => ({
      ...prev,
      conversations: [record, ...prev.conversations].slice(0, 20),
    }));
  }, []);

  const setTestMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>> = useCallback(
    (updater) => {
      setState((prev) => ({
        ...prev,
        testMessages:
          typeof updater === 'function' ? updater(prev.testMessages) : updater,
      }));
    },
    [],
  );

  const resetTestMessages = useCallback(() => {
    setState((prev) => ({
      ...prev,
      testMessages: [
        {
          id: `tm-${Date.now()}`,
          role: 'assistant',
          text: 'Conversation reset. Ask a question to test your assistant against your indexed knowledge base.',
          timestamp: 'Just now',
        },
      ],
    }));
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        route,
        navigate,
        state,
        updateAccount,
        updateCompany,
        updateBot,
        updateAppearance,
        addDocument,
        updateDocument,
        removeDocument,
        addDomain,
        removeDomain,
        addTeamMember,
        updateTeamMemberRole,
        removeTeamMember,
        addConversation,
        setTestMessages,
        resetTestMessages,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside WorkspaceProvider');
  }
  return ctx;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function toSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'workspace'
  );
}
