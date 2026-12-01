import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const ContactModal = lazy(() => import('./components/ContactModal'));

const THEME_STORAGE_KEY = 'mirez-theme';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactEverOpened, setContactEverOpened] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('');

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenContact = (serviceId = '') => {
    setSelectedServiceId(serviceId);
    setContactEverOpened(true);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-zinc-900 transition-colors duration-200 dark:bg-[#060608] dark:text-[#F4F4F6]">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenContact={handleOpenContact}
      />

      <main>
        <Hero onOpenContact={handleOpenContact} />
        <Services onOpenContact={handleOpenContact} />
        <Portfolio onOpenContact={handleOpenContact} />
        <Process />
        <FAQ />
      </main>

      <Footer onOpenContact={handleOpenContact} />

      {contactEverOpened && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={contactOpen}
            onClose={() => setContactOpen(false)}
            initialServiceId={selectedServiceId}
          />
        </Suspense>
      )}
    </div>
  );
}
