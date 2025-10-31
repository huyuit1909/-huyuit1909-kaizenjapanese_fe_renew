import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { VocabularyProvider } from './contexts/VocabularyContext';
import { AppSidebar } from './components/AppSidebar';
import { AppHeader } from './components/AppHeader';
import { Dashboard } from './components/pages/Dashboard';
import { SearchWord } from './components/pages/SearchWord';
import { SavedWords } from './components/pages/SavedWords';
import { LearningBoard } from './components/pages/LearningBoard';
import { ReviewFlashcard } from './components/pages/ReviewFlashcard';
import { Settings } from './components/pages/Settings';

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const pageComponents: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    search: <SearchWord />,
    saved: <SavedWords />,
    board: <LearningBoard />,
    review: <ReviewFlashcard />,
    settings: <Settings />,
  };

  const pageTitles: Record<string, string> = {
    dashboard: t('dashboard'),
    search: t('searchWord'),
    saved: t('savedWords'),
    board: t('learningBoard'),
    review: t('reviewFlashcard'),
    settings: t('settings'),
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <AppSidebar
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        collapsed={sidebarCollapsed}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader
          pageTitle={pageTitles[currentPage]}
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        <main className="flex-1 overflow-y-auto p-6">
          {pageComponents[currentPage]}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <VocabularyProvider>
          <AppContent />
        </VocabularyProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
