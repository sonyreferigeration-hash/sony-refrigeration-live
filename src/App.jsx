import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { MainLayout } from './layouts/MainLayout';
import { AboutPage } from './pages/AboutPage';
import { AcRepairPage } from './pages/AcRepairPage';
import { ContactPage } from './pages/ContactPage';
import { DeepFreezerRepairPage } from './pages/DeepFreezerRepairPage';
import { HomePage } from './pages/HomePage';
import { MicrowaveRepairPage } from './pages/MicrowaveRepairPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RefrigeratorRepairPage } from './pages/RefrigeratorRepairPage';
import { SparePartsPage } from './pages/SparePartsPage';
import { WashingMachineRepairPage } from './pages/WashingMachineRepairPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            {/* Primary 9 Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/ac-repair-service" element={<AcRepairPage />} />
            <Route path="/refrigerator-repair" element={<RefrigeratorRepairPage />} />
            <Route path="/washing-machine-repair" element={<WashingMachineRepairPage />} />
            <Route path="/microwave-repair" element={<MicrowaveRepairPage />} />
            <Route path="/deep-freezer-repair" element={<DeepFreezerRepairPage />} />
            <Route path="/spare-parts" element={<SparePartsPage />} />
            <Route path="/contact-us" element={<ContactPage />} />

            {/* Legacy .html Bookmark Compatibility Redirects */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/about-us.html" element={<Navigate to="/about-us" replace />} />
            <Route path="/ac-repair-service.html" element={<Navigate to="/ac-repair-service" replace />} />
            <Route path="/refrigerator-repair.html" element={<Navigate to="/refrigerator-repair" replace />} />
            <Route path="/washing-machine-repair.html" element={<Navigate to="/washing-machine-repair" replace />} />
            <Route path="/microwave-repair.html" element={<Navigate to="/microwave-repair" replace />} />
            <Route path="/deep-freezer-repair.html" element={<Navigate to="/deep-freezer-repair" replace />} />
            <Route path="/spare-parts.html" element={<Navigate to="/spare-parts" replace />} />
            <Route path="/contact-us.html" element={<Navigate to="/contact-us" replace />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </LanguageProvider>
  );
}
