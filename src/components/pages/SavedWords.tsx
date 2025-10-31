import React, { useState } from 'react';
import { Edit, Trash2, Volume2, StickyNote } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { useLanguage } from '../../contexts/LanguageContext';
import { useVocabulary } from '../../contexts/VocabularyContext';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

export const SavedWords: React.FC = () => {
  const { t } = useLanguage();
  const { getWordsByStatus, removeWord } = useVocabulary();
  const [filter, setFilter] = useState('all');

  const filteredWords = getWordsByStatus(filter);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      new: 'default',
      learning: 'secondary',
      learned: 'outline',
      hard: 'destructive',
    };

    const labels: Record<string, string> = {
      new: t('new'),
      learning: t('learning'),
      learned: t('learned'),
      hard: t('hard'),
    };

    return (
      <Badge variant={variants[status] || 'default'}>
        {labels[status] || status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="all">{t('all')}</TabsTrigger>
          <TabsTrigger value="new">{t('new')}</TabsTrigger>
          <TabsTrigger value="learning">{t('learning')}</TabsTrigger>
          <TabsTrigger value="learned">{t('learned')}</TabsTrigger>
          <TabsTrigger value="hard">{t('hard')}</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Từ Kanji</TableHead>
              <TableHead>Hiragana</TableHead>
              <TableHead>{t('meaning')}</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Ngày thêm</TableHead>
              <TableHead>Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredWords.map(word => (
              <TableRow key={word.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-900 dark:text-white">
                      {word.kanji}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6"
                    >
                      <Volume2 className="w-3 h-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600 dark:text-gray-400">
                  {word.hiragana}
                </TableCell>
                <TableCell className="text-gray-700 dark:text-gray-300">
                  {word.meaning}
                </TableCell>
                <TableCell>{getStatusBadge(word.status)}</TableCell>
                <TableCell className="text-gray-500 dark:text-gray-400">
                  {word.dateAdded}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="w-8 h-8">
                      <StickyNote className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="w-8 h-8">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 text-red-500 hover:text-red-600"
                      onClick={() => removeWord(word.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredWords.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            Không có từ nào trong danh mục này
          </p>
        </div>
      )}
    </div>
  );
};
