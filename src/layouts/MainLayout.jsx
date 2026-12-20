import { useState } from 'react';
import { TopBar } from '../components/layout/TopBar';
import { Navbar } from '../components/layout/Navbar';
import { MobileDrawer } from '../components/layout/MobileDrawer';
import { Footer } from '../components/layout/Footer';
import { FloatingActions } from '../components/layout/FloatingActions';
import { ScrollToTop } from '../components/common/ScrollToTop';

export function MainLayout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="app-shell">
      <a href="#mainContent" className="skip-link">
        Skip to main content
      </a>

      <TopBar />
      <Navbar onOpenDrawer={() => setDrawerOpen(true)} />
      <MobileDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main id="mainContent" className="app-main">
        {children}
      </main>

      <Footer />
      <ScrollToTop />
      <FloatingActions />
    </div>
  );
}
