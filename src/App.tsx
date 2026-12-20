import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { LandingPage } from './pages/LandingPage';
import { AuthRegisterPage } from './pages/AuthRegisterPage';
import { AuthLoginPage } from './pages/AuthLoginPage';
import { EmailVerificationPage } from './pages/EmailVerificationPage';
import { Step1CompanyProfile } from './pages/Step1CompanyProfile';
import { Step2ChatbotSetup } from './pages/Step2ChatbotSetup';
import { Step3KnowledgeBase } from './pages/Step3KnowledgeBase';
import { Step4Appearance } from './pages/Step4Appearance';
import { Step5TestChatbot } from './pages/Step5TestChatbot';
import { Step6ConnectWebsite } from './pages/Step6ConnectWebsite';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';

function AppRouter() {
  const { route } = useWorkspace();

  switch (route) {
    case 'register':
      return <AuthRegisterPage />;
    case 'login':
      return <AuthLoginPage />;
    case 'verify':
      return <EmailVerificationPage />;
    case 'onboarding-1':
      return <Step1CompanyProfile />;
    case 'onboarding-2':
      return <Step2ChatbotSetup />;
    case 'onboarding-3':
      return <Step3KnowledgeBase />;
    case 'onboarding-4':
      return <Step4Appearance />;
    case 'onboarding-5':
      return <Step5TestChatbot />;
    case 'onboarding-6':
      return <Step6ConnectWebsite />;
    case 'dashboard':
      return <DashboardPage activeNav="overview" />;
    case 'conversations':
      return <DashboardPage activeNav="conversations" />;
    case 'settings':
      return <SettingsPage />;
    case 'landing':
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <WorkspaceProvider>
      <AppRouter />
    </WorkspaceProvider>
  );
}
