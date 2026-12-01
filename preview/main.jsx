import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import './preview.css';
import { I18nProvider } from './i18n/I18nContext.jsx';
import Stage2Preview from './Stage2Preview.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <Stage2Preview />
      </I18nProvider>
    </MotionConfig>
  </StrictMode>
);
