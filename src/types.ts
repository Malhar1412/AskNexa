export type AppRoute =
  | 'landing'
  | 'register'
  | 'login'
  | 'verify'
  | 'onboarding-1'
  | 'onboarding-2'
  | 'onboarding-3'
  | 'onboarding-4'
  | 'onboarding-5'
  | 'onboarding-6'
  | 'dashboard'
  | 'conversations'
  | 'settings';

export type DocType = 'PDF' | 'DOCX' | 'TXT' | 'FAQ' | 'Text';
export type DocStatus = 'Ready' | 'Processing' | 'Uploading' | 'Failed';
export type BotPersonality = 'Professional' | 'Friendly' | 'Formal' | 'Concise';
export type BotPurpose =
  | 'Customer support'
  | 'Product assistance'
  | 'Frequently asked questions'
  | 'Sales assistance'
  | 'General business assistant';

export interface UserAccount {
  fullName: string;
  email: string;
  verified: boolean;
  signedIn: boolean;
}

export interface CompanyProfile {
  name: string;
  websiteUrl: string;
  industry: string;
  size: string;
  description: string;
  logoFileName: string;
  logoDataUrl: string | null;
}

export interface BotConfig {
  name: string;
  description: string;
  language: string;
  purpose: BotPurpose;
  personality: BotPersonality;
  fallbackMessage: string;
  showCitations: boolean;
  collectFeedback: boolean;
  autoSync: boolean;
  isLive: boolean;
  isPaused: boolean;
}

export interface AppearanceConfig {
  brandColorHex: string;
  brandColorKey: 'indigo' | 'violet' | 'navy' | 'green';
  launcherIcon: 'chat' | 'bot' | 'support';
  welcomeMessage: string;
  placeholder: string;
  suggestedQuestions: string;
  placement: 'left' | 'right';
  theme: 'light' | 'dark';
}

export interface KnowledgeDoc {
  id: string;
  name: string;
  type: DocType;
  size: string;
  progress: number;
  status: DocStatus;
  content: string;
  uploadedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: string;
  foundInKnowledge?: boolean;
  feedback?: 'up' | 'down' | null;
  isError?: boolean;
  timestamp: string;
}

export interface ConversationRecord {
  id: string;
  name: string;
  pageUrl: string;
  timeAgo: string;
  status: 'resolved' | 'review';
  badgeText: string;
  question: string;
  answer: string;
  source: string;
  feedback: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Editor' | 'Viewer';
  status: 'Active' | 'Invited';
}

export interface WorkspaceState {
  account: UserAccount;
  company: CompanyProfile;
  bot: BotConfig;
  appearance: AppearanceConfig;
  documents: KnowledgeDoc[];
  authorizedDomains: string[];
  team: TeamMember[];
  conversations: ConversationRecord[];
  testMessages: ChatMessage[];
}

export interface ChatApiResponse {
  answer: string;
  foundInKnowledge: boolean;
  source: string;
  error?: string;
}
