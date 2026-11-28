import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdmissionsModal from './components/AdmissionsModal';
import VirtualTourModal from './components/VirtualTourModal';
import PortalModal from './components/PortalModal';
import useScrollReveal from './hooks/useScrollReveal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import CampusPage from './pages/CampusPage';
import BalBhavanPage from './pages/BalBhavanPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useScrollReveal();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [admissionsState, setAdmissionsState] = useState({ open: false, mode: 'enquiry' });
  const [tourOpen, setTourOpen] = useState(false);
  const [portalModal, setPortalModal] = useState(null);

  const openAdmissions = (mode = 'enquiry') => {
    setAdmissionsState({ open: true, mode });
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar
        onOpenAdmissions={openAdmissions}
        onOpenTour={() => setTourOpen(true)}
        onOpenPortal={(type) => setPortalModal(type)}
      />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onOpenAdmissions={openAdmissions}
              onOpenTour={() => setTourOpen(true)}
            />
          }
        />
        <Route path="/about" element={<AboutPage onOpenAdmissions={openAdmissions} />} />
        <Route path="/academics" element={<AcademicsPage onOpenAdmissions={openAdmissions} />} />
        <Route
          path="/campus"
          element={
            <CampusPage
              onOpenTour={() => setTourOpen(true)}
              onOpenAdmissions={openAdmissions}
            />
          }
        />
        <Route path="/bal-bhavan" element={<BalBhavanPage onOpenAdmissions={openAdmissions} />} />
        <Route
          path="*"
          element={
            <HomePage
              onOpenAdmissions={openAdmissions}
              onOpenTour={() => setTourOpen(true)}
            />
          }
        />
      </Routes>
      <Footer onOpenAdmissions={openAdmissions} />

      <AdmissionsModal
        key={admissionsState.mode + String(admissionsState.open)}
        isOpen={admissionsState.open}
        initialMode={admissionsState.mode}
        onClose={() => setAdmissionsState((prev) => ({ ...prev, open: false }))}
      />

      <VirtualTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onBookVisit={() => openAdmissions('visit')}
      />

      <PortalModal
        activeModal={portalModal}
        onClose={() => setPortalModal(null)}
        onOpenAdmissions={openAdmissions}
      />
    </BrowserRouter>
  );
}
