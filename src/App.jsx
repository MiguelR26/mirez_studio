import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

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
  const [selectedService, setSelectedService] = useState('');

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

  const handleOpenContact = (service = '') => {
    setSelectedService(service);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-zinc-900 dark:bg-[#060608] dark:text-[#F4F4F6] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenContact={handleOpenContact}
      />
      <main>
        <Hero onOpenContact={handleOpenContact} />
        <Services onOpenContact={handleOpenContact} />
      </main>
      <Footer onOpenContact={handleOpenContact} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
}
