import React, { createContext, useContext, useState } from 'react';

export interface Word {
  id: string;
  kanji: string;
  hiragana: string;
  meaning: string;
  meaningEn?: string;
  example?: string;
  status: 'new' | 'learning' | 'learned' | 'hard';
  note?: string;
  dateAdded: string;
}

interface VocabularyContextType {
  words: Word[];
  savedWords: Word[];
  searchHistory: string[];
  addWord: (word: Word) => void;
  removeWord: (id: string) => void;
  updateWord: (id: string, updates: Partial<Word>) => void;
  addSearchHistory: (query: string) => void;
  getWordsByStatus: (status?: string) => Word[];
}

const mockWords: Word[] = [
  {
    id: '1',
    kanji: '改善',
    hiragana: 'かいぜん',
    meaning: 'Cải thiện, cải tiến',
    meaningEn: 'Improvement, Kaizen',
    example: '品質改善に取り組む',
    status: 'learned',
    dateAdded: '2025-10-20',
  },
  {
    id: '2',
    kanji: '勉強',
    hiragana: 'べんきょう',
    meaning: 'Học tập',
    meaningEn: 'Study',
    example: '毎日日本語を勉強します',
    status: 'learning',
    dateAdded: '2025-10-25',
  },
  {
    id: '3',
    kanji: '美しい',
    hiragana: 'うつくしい',
    meaning: 'Đẹp',
    meaningEn: 'Beautiful',
    example: '桜の花が美しい',
    status: 'new',
    dateAdded: '2025-10-30',
  },
  {
    id: '4',
    kanji: '大切',
    hiragana: 'たいせつ',
    meaning: 'Quan trọng, quý giá',
    meaningEn: 'Important, precious',
    example: '時間は大切です',
    status: 'learning',
    dateAdded: '2025-10-28',
  },
  {
    id: '5',
    kanji: '難しい',
    hiragana: 'むずかしい',
    meaning: 'Khó',
    meaningEn: 'Difficult',
    example: '漢字は難しいです',
    status: 'hard',
    dateAdded: '2025-10-15',
  },
];

const VocabularyContext = createContext<VocabularyContextType | undefined>(undefined);

export const VocabularyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [words, setWords] = useState<Word[]>(mockWords);
  const [savedWords, setSavedWords] = useState<Word[]>(mockWords);
  const [searchHistory, setSearchHistory] = useState<string[]>([
    '勉強',
    '美しい',
    '改善',
  ]);

  const addWord = (word: Word) => {
    setSavedWords(prev => [...prev, word]);
  };

  const removeWord = (id: string) => {
    setSavedWords(prev => prev.filter(w => w.id !== id));
  };

  const updateWord = (id: string, updates: Partial<Word>) => {
    setSavedWords(prev =>
      prev.map(w => (w.id === id ? { ...w, ...updates } : w))
    );
  };

  const addSearchHistory = (query: string) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(q => q !== query);
      return [query, ...filtered].slice(0, 10);
    });
  };

  const getWordsByStatus = (status?: string) => {
    if (!status || status === 'all') return savedWords;
    return savedWords.filter(w => w.status === status);
  };

  return (
    <VocabularyContext.Provider
      value={{
        words,
        savedWords,
        searchHistory,
        addWord,
        removeWord,
        updateWord,
        addSearchHistory,
        getWordsByStatus,
      }}
    >
      {children}
    </VocabularyContext.Provider>
  );
};

export const useVocabulary = () => {
  const context = useContext(VocabularyContext);
  if (!context) {
    throw new Error('useVocabulary must be used within VocabularyProvider');
  }
  return context;
};
