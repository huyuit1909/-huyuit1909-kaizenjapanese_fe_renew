import React, { createContext, useContext, useState } from 'react';

type Language = 'jp' | 'en' | 'vn';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  jp: {
    dashboard: 'ダッシュボード',
    searchWord: '単語検索',
    savedWords: '保存した単語',
    learningBoard: '学習ボード',
    reviewFlashcard: '復習',
    settings: '設定',
    wordOfTheDay: '今日の単語',
    totalWords: '合計単語数',
    wordsThisWeek: '今週の単語',
    memoryRate: '記憶率',
    search: '検索',
    save: '保存',
    delete: '削除',
    edit: '編集',
    listen: '聞く',
    addToBoard: 'ボードに追加',
    new: '新規',
    learning: '学習中',
    learned: '習得済み',
    hard: '難しい',
    all: 'すべて',
    meaning: '意味',
    reading: '読み方',
    example: '例文',
    remembered: '覚えた',
    needReview: '復習が必要',
  },
  en: {
    dashboard: 'Dashboard',
    searchWord: 'Search Word',
    savedWords: 'Saved Words',
    learningBoard: 'Learning Board',
    reviewFlashcard: 'Review Flashcard',
    settings: 'Settings',
    wordOfTheDay: 'Word of the Day',
    totalWords: 'Total Words',
    wordsThisWeek: 'Words This Week',
    memoryRate: 'Memory Rate',
    search: 'Search',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    listen: 'Listen',
    addToBoard: 'Add to Board',
    new: 'New',
    learning: 'Learning',
    learned: 'Learned',
    hard: 'Hard',
    all: 'All',
    meaning: 'Meaning',
    reading: 'Reading',
    example: 'Example',
    remembered: 'Remembered',
    needReview: 'Need Review',
  },
  vn: {
    dashboard: 'Tổng quan',
    searchWord: 'Tra cứu từ vựng',
    savedWords: 'Danh sách từ đã lưu',
    learningBoard: 'Bảng học tập',
    reviewFlashcard: 'Ôn tập từ vựng',
    settings: 'Cài đặt',
    wordOfTheDay: 'Từ trong ngày',
    totalWords: 'Tổng số từ',
    wordsThisWeek: 'Từ học trong tuần',
    memoryRate: 'Tỷ lệ ghi nhớ',
    search: 'Tìm kiếm',
    save: 'Lưu',
    delete: 'Xóa',
    edit: 'Sửa',
    listen: 'Nghe',
    addToBoard: 'Thêm vào board',
    new: 'Mới',
    learning: 'Đang học',
    learned: 'Đã học',
    hard: 'Khó',
    all: 'Tất cả',
    meaning: 'Nghĩa',
    reading: 'Cách đọc',
    example: 'Ví dụ',
    remembered: 'Đã nhớ',
    needReview: 'Cần ôn lại',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('vn');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
