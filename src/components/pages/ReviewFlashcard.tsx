import React, { useState } from 'react';
import { RotateCcw, Volume2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';
import { useLanguage } from '../../contexts/LanguageContext';
import { useVocabulary } from '../../contexts/VocabularyContext';
import { Progress } from '../ui/progress';

export const ReviewFlashcard: React.FC = () => {
  const { t } = useLanguage();
  const { savedWords } = useVocabulary();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mode, setMode] = useState('flashcard');

  const currentWord = savedWords[currentIndex];
  const progress = ((currentIndex + 1) / savedWords.length) * 100;

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % savedWords.length);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setCurrentIndex(prev =>
      prev === 0 ? savedWords.length - 1 : prev - 1
    );
  };

  const handleRemembered = () => {
    // Mark as remembered and move to next
    handleNext();
  };

  const handleNeedReview = () => {
    // Mark as need review and move to next
    handleNext();
  };

  if (!currentWord) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500 dark:text-gray-400">
          Không có từ nào để ôn tập
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Tabs value={mode} onValueChange={setMode}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="flashcard">Flashcard</TabsTrigger>
          <TabsTrigger value="quiz">Quiz</TabsTrigger>
          <TabsTrigger value="listening">Listening</TabsTrigger>
          <TabsTrigger value="writing">Writing</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400">
            {currentIndex + 1} / {savedWords.length}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentIndex(0)}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Bắt đầu lại
          </Button>
        </div>
        <Progress value={progress} />
      </div>

      {mode === 'flashcard' && (
        <>
          <Card
            className="min-h-[400px] cursor-pointer hover:shadow-lg transition-all"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <CardContent className="flex flex-col items-center justify-center h-full min-h-[400px] p-8">
              {!isFlipped ? (
                <div className="text-center space-y-6">
                  <div className="flex items-center justify-center gap-4">
                    <span className="text-gray-900 dark:text-white">
                      {currentWord.kanji}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={e => {
                        e.stopPropagation();
                      }}
                    >
                      <Volume2 className="w-5 h-5" />
                    </Button>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">
                    Nhấp để xem đáp án
                  </p>
                </div>
              ) : (
                <div className="text-center space-y-6 w-full">
                  <div>
                    <div className="text-gray-900 dark:text-white mb-2">
                      {currentWord.kanji}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400 mb-4">
                      {currentWord.hiragana}
                    </div>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                      {currentWord.meaning}
                    </p>
                    {currentWord.meaningEn && (
                      <p className="text-gray-500 dark:text-gray-400 mb-4">
                        {currentWord.meaningEn}
                      </p>
                    )}
                  </div>
                  {currentWord.example && (
                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                      <p className="text-gray-600 dark:text-gray-400">
                        {currentWord.example}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={handleNeedReview}
              className="border-orange-500 text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20"
            >
              {t('needReview')}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleRemembered}
              className="border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
            >
              {t('remembered')}
            </Button>
          </div>
        </>
      )}

      {mode !== 'flashcard' && (
        <Card>
          <CardContent className="flex items-center justify-center min-h-[400px]">
            <p className="text-gray-500 dark:text-gray-400">
              Chế độ {mode} đang được phát triển
            </p>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Trước
        </Button>
        <Button
          variant="outline"
          onClick={handleNext}
          disabled={currentIndex === savedWords.length - 1}
        >
          Tiếp
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};
