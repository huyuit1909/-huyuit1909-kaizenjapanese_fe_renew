import React from 'react';
import { TrendingUp, BookOpen, Target, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { useLanguage } from '../../contexts/LanguageContext';
import { useVocabulary } from '../../contexts/VocabularyContext';

export const Dashboard: React.FC = () => {
  const { t } = useLanguage();
  const { savedWords, getWordsByStatus } = useVocabulary();

  const totalWords = savedWords.length;
  const wordsThisWeek = 12;
  const memoryRate = 78;
  const newWords = getWordsByStatus('new').length;
  const learningWords = getWordsByStatus('learning').length;
  const learnedWords = getWordsByStatus('learned').length;

  const wordOfTheDay = {
    kanji: '感謝',
    hiragana: 'かんしゃ',
    meaning: 'Lòng biết ơn, sự cảm tạ',
    meaningEn: 'Gratitude, appreciation',
    example: '感謝の気持ちを伝える',
  };

  const stats = [
    {
      title: t('totalWords'),
      value: totalWords,
      icon: BookOpen,
      color: 'bg-blue-500',
    },
    {
      title: t('wordsThisWeek'),
      value: wordsThisWeek,
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      title: t('memoryRate'),
      value: `${memoryRate}%`,
      icon: Target,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="mt-2 text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              {t('wordOfTheDay')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-6">
              <div className="text-gray-900 dark:text-white mb-2">
                {wordOfTheDay.kanji}
              </div>
              <div className="text-gray-600 dark:text-gray-400 mb-4">
                {wordOfTheDay.hiragana}
              </div>
              <div className="text-gray-700 dark:text-gray-300 mb-1">
                {wordOfTheDay.meaning}
              </div>
              <div className="text-gray-500 dark:text-gray-400">
                {wordOfTheDay.meaningEn}
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">
                {wordOfTheDay.example}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tiến độ học tập</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  {t('new')}
                </span>
                <span className="text-gray-900 dark:text-white">
                  {newWords} từ
                </span>
              </div>
              <Progress value={(newWords / totalWords) * 100} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  {t('learning')}
                </span>
                <span className="text-gray-900 dark:text-white">
                  {learningWords} từ
                </span>
              </div>
              <Progress value={(learningWords / totalWords) * 100} />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  {t('learned')}
                </span>
                <span className="text-gray-900 dark:text-white">
                  {learnedWords} từ
                </span>
              </div>
              <Progress value={(learnedWords / totalWords) * 100} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Gợi ý từ để học tiếp theo</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {savedWords.slice(0, 3).map(word => (
              <div
                key={word.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors cursor-pointer"
              >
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
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
