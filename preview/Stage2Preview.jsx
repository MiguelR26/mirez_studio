import { useState, useEffect } from 'react';
import PreviewNavbar from './components/PreviewNavbar';
import PreviewHero from './components/PreviewHero';
import PreviewServices from './components/PreviewServices';
import PreviewPortfolio from './components/PreviewPortfolio';
import PreviewProcess from './components/PreviewProcess';
import PreviewFAQ from './components/PreviewFAQ';
import PreviewFooter from './components/PreviewFooter';
import PreviewContactModal from './components/PreviewContactModal';

const PREVIEW_THEME_STORAGE_KEY = 'mirez-preview-theme';

function getInitialPreviewTheme() {
  try {
    const saved = localStorage.getItem(PREVIEW_THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function Stage2Preview() {
  const [theme, setTheme] = useState(getInitialPreviewTheme);
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('');

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(PREVIEW_THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenContact = (serviceId = '') => {
    setSelectedServiceId(serviceId);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-zinc-900 transition-colors duration-200 dark:bg-[#060608] dark:text-[#F4F4F6]">
      <PreviewNavbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenContact={handleOpenContact}
      />

      <main>
        <PreviewHero onOpenContact={handleOpenContact} />
        <PreviewServices onOpenContact={handleOpenContact} />
        <PreviewPortfolio onOpenContact={handleOpenContact} />
        <PreviewProcess />
        <PreviewFAQ />
      </main>

      <PreviewFooter onOpenContact={handleOpenContact} />

      <PreviewContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialServiceId={selectedServiceId}
      />
    </div>
  );
}
