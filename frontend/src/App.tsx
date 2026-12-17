import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DashboardHomePage } from '@/pages/DashboardHomePage';
import { IndividualDonorsPage } from '@/pages/IndividualDonorsPage';
import { InstitutionalDonorsPage } from '@/pages/InstitutionalDonorsPage';
import { AiAssistantPage } from '@/pages/AiAssistantPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardHomePage />} />
        <Route path="/donors/individual" element={<IndividualDonorsPage />} />
        <Route path="/donors/institutional" element={<InstitutionalDonorsPage />} />
        <Route path="/ai-assistant" element={<AiAssistantPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
