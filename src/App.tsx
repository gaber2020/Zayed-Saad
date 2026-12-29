import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/src/components/Layout';
import { HomePage } from '@/src/pages/HomePage';
import { PracticeAreasPage } from '@/src/pages/PracticeAreasPage';
import { PracticeAreaDetailPage } from '@/src/pages/PracticeAreaDetailPage';
import { TeamPage } from '@/src/pages/TeamPage';
import { ConsultationsPage } from '@/src/pages/ConsultationsPage';
import { BookPage } from '@/src/pages/BookPage';
import { InsightsPage } from '@/src/pages/InsightsPage';
import { InsightDetailPage } from '@/src/pages/InsightDetailPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { LegalPage } from '@/src/pages/LegalPage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/practice-areas" element={<PracticeAreasPage />} />
          <Route path="/practice-areas/:slug" element={<PracticeAreaDetailPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/consultations" element={<ConsultationsPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
