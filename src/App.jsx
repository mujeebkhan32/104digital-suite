import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import Inbox from './pages/Inbox';
import Proposals from './pages/Proposals';
import Analytics from './pages/Analytics';
import UpworkIntegrations from './pages/UpworkIntegrations';
import UpworkCallback from './pages/UpworkCallback';
import CompetitorIntelligence from './pages/CompetitorIntelligence';
import Financials from './pages/Financials';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import { AuthProvider } from './components/AuthProvider';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="leads" element={<Leads />} />
            <Route path="inbox" element={<Inbox />} />
            <Route path="proposals" element={<Proposals />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="upwork" element={<UpworkIntegrations />} />
            <Route path="upwork/callback" element={<UpworkCallback />} />
            <Route path="competitors" element={<CompetitorIntelligence />} />
            <Route path="financials" element={<Financials />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
