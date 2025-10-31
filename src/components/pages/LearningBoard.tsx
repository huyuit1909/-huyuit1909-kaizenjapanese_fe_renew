import React, { useState } from 'react';
import { GripVertical } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useLanguage } from '../../contexts/LanguageContext';
import { useVocabulary, Word } from '../../contexts/VocabularyContext';
import { Progress } from '../ui/progress';

export const LearningBoard: React.FC = () => {
  const { t } = useLanguage();
  const { savedWords, updateWord } = useVocabulary();

  const columns = [
    { id: 'new', title: t('new'), color: 'bg-blue-100 dark:bg-blue-900/20' },
    {
      id: 'learning',
      title: t('learning'),
      color: 'bg-yellow-100 dark:bg-yellow-900/20',
    },
    {
      id: 'learned',
      title: t('learned'),
      color: 'bg-green-100 dark:bg-green-900/20',
    },
    {
      id: 'hard',
      title: t('hard'),
      color: 'bg-red-100 dark:bg-red-900/20',
    },
  ];

  const getWordsByStatus = (status: string) => {
    return savedWords.filter(word => word.status === status);
  };

  const handleDragStart = (e: React.DragEvent, word: Word) => {
    e.dataTransfer.setData('wordId', word.id);
  };

  const handleDrop = (e: React.DragEvent, newStatus: string) => {
    e.preventDefault();
    const wordId = e.dataTransfer.getData('wordId');
    updateWord(wordId, { status: newStatus as any });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const totalWords = savedWords.length;
  const progressByStatus = columns.map(col => ({
    status: col.title,
    count: getWordsByStatus(col.id).length,
    percentage: (getWordsByStatus(col.id).length / totalWords) * 100,
  }));

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Tiến độ học tập tổng quan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {progressByStatus.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600 dark:text-gray-400">
                    {item.status}
                  </span>
                  <span className="text-gray-900 dark:text-white">
                    {item.count}
                  </span>
                </div>
                <Progress value={item.percentage} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map(column => {
          const words = getWordsByStatus(column.id);

          return (
            <div key={column.id} className="space-y-3">
              <div
                className={`${column.color} p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-900 dark:text-white">
                    {column.title}
                  </h3>
                  <span className="text-gray-600 dark:text-gray-400">
                    {words.length}
                  </span>
                </div>
              </div>

              <div
                className="space-y-2 min-h-[400px]"
                onDrop={e => handleDrop(e, column.id)}
                onDragOver={handleDragOver}
              >
                {words.map(word => (
                  <Card
                    key={word.id}
                    draggable
                    onDragStart={e => handleDragStart(e, word)}
                    className="cursor-move hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2">
                        <GripVertical className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-gray-900 dark:text-white mb-1">
                            {word.kanji}
                          </div>
                          <div className="text-gray-500 dark:text-gray-400 mb-2">
                            {word.hiragana}
                          </div>
                          <div className="text-gray-700 dark:text-gray-300">
                            {word.meaning}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {words.length === 0 && (
                  <div className="text-center py-8 text-gray-400 dark:text-gray-600 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                    Kéo thả từ vào đây
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
