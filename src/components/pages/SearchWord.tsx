import React, { useState } from 'react';
import { Search, Volume2, BookmarkPlus, Plus } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { useLanguage } from '../../contexts/LanguageContext';
import { useVocabulary } from '../../contexts/VocabularyContext';
import { Badge } from '../ui/badge';

export const SearchWord: React.FC = () => {
  const { t } = useLanguage();
  const { searchHistory, addSearchHistory, words, addWord } = useVocabulary() as any;
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(words.slice(0, 6));
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSaveApiResult = () => {
    if (!apiResult) return;
    const newWord = {
      id: `${Date.now()}`,
      kanji: apiResult.word || apiResult.kanji,
      hiragana: apiResult.reading,
      meaning: apiResult.meaning,
      meaningEn: undefined,
      example: apiResult.example,
      status: 'new' as const,
      dateAdded: new Date().toISOString().slice(0, 10),
    };
    addWord(newWord);
  };
  const [apiResult, setApiResult] = useState<
    | {
        word: string;
        reading: string;
        meaning: string;
        kanji: string;
        example?: string;
        usage?: string;
      }
    | null
  >(null);

  const handleSearch = async () => {
    setAttempted(true);
    if (!searchQuery.trim()) return;
    addSearchHistory(searchQuery);
    setIsLoading(true);
    setErrorMessage(null);
    setApiResult(null);
    try {
      const response = await fetch('/api/word/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ word: searchQuery.trim() }),
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      // サーバーが text/plain や二重にJSON化した文字列を返すケースへ対応
      const rawText = await response.text();
      let data: unknown;
      // 1st parse: rawText が JSON 文字列 or JSON オブジェクト文字列のどちらでも受ける
      try {
        data = JSON.parse(rawText);
      } catch {
        // サーバーが完全にJSONでない場合はエラー
        throw new Error('Response is not JSON');
      }
      // data が文字列のとき、更に整形（```json ... ``` や余計な文字を除去）
      if (typeof data === 'string') {
        let text = data.trim();
        // ```json\n ... \n``` を除去
        if (text.startsWith('```')) {
          // 先頭のコードフェンス行を落とす
          const firstNewline = text.indexOf('\n');
          if (firstNewline !== -1) {
            text = text.slice(firstNewline + 1);
          }
          // 末尾の ``` を落とす
          const fenceIndex = text.lastIndexOf('```');
          if (fenceIndex !== -1) {
            text = text.slice(0, fenceIndex);
          }
          text = text.trim();
        }
        // 保険: 最初の { から最後の } までを抽出
        const start = text.indexOf('{');
        const end = text.lastIndexOf('}');
        if (start !== -1 && end !== -1 && end > start) {
          text = text.slice(start, end + 1);
        }
        try {
          data = JSON.parse(text);
        } catch {
          throw new Error('Invalid JSON string in response');
        }
      }

      if (
        typeof data === 'object' &&
        data !== null &&
        'word' in data &&
        'reading' in data &&
        'meaning' in data &&
        'kanji' in data
      ) {
        setApiResult(data as typeof apiResult extends infer T ? T : never);
        setIsDialogOpen(true);
      } else {
        throw new Error('Unexpected response shape');
      }

      // 任意: 既存のダミー検索結果はそのまま維持
      setSearchResults(words);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const playAudio = (word: string) => {
    // Mock audio playback
    console.log('Playing audio for:', word);
  };

  return (
    <div className="space-y-6">
      {/* Focused styling area wrapper */}
      <div className="max-w-3xl mx-auto rounded-2xl p-[1px] bg-gradient-to-br from-sky-200 via-violet-200 to-pink-200 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700">
        <div className="rounded-2xl bg-white/70 dark:bg-neutral-950/60 backdrop-blur supports-[backdrop-filter]:bg-white/50 p-4 md:p-6 shadow-[0_20px_60px_-25px_rgba(99,102,241,0.45)]">
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder={`${t('search')}...`}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-12 pr-24 h-14"
          />
          <Button
            onClick={handleSearch}
            className="absolute right-2 top-1/2 -translate-y-1/2"
            disabled={isLoading || !searchQuery.trim()}
          >
            {isLoading ? `${t('search')}...` : t('search')}
          </Button>
        </div>

        {attempted && !searchQuery.trim() && (
          <p className="mt-2 text-sm text-red-600">Vui lòng nhập từ khóa tìm kiếm.</p>
        )}

        {searchHistory.length > 0 && (
          <div className="mt-4 mb-6 px-2 py-3">
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              Lịch sử tìm kiếm gần đây
            </p>
            <div className="flex flex-wrap gap-3">
              {searchHistory.map((query, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700"
                  onClick={() => {
                    setSearchQuery(query);
                    handleSearch();
                  }}
                >
                  {query}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300">{t('search')}...</div>
      )}

      {errorMessage && (
        <div className="max-w-2xl mx-auto text-red-600">{errorMessage}</div>
      )}

      {apiResult && (
        <>
          <div className="max-w-2xl mx-auto rounded-xl p-[1px] bg-gradient-to-br from-sky-300 via-violet-300 to-pink-300 dark:from-indigo-600 dark:via-purple-600 dark:to-pink-600">
            <Card className="border-0 shadow-md rounded-[11px] bg-white dark:bg-neutral-950">
              <CardContent className="pt-6 space-y-3">
                <div className="h-1 w-full rounded-full bg-gradient-to-r from-sky-300 via-violet-300 to-pink-300 dark:from-indigo-500 dark:via-purple-500 dark:to-pink-500" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xl md:text-2xl bg-gradient-to-r from-sky-600 via-violet-600 to-pink-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                    {apiResult.word}
                  </div>
                  <div className="text-sm md:text-base text-slate-500 dark:text-gray-400">{apiResult.reading}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                    {apiResult.kanji}
                  </div>
                  <Button size="sm" variant="outline" onClick={handleSaveApiResult}>
                    <BookmarkPlus className="w-4 h-4 mr-1" /> {t('save')}
                  </Button>
                </div>
              </div>
              <div className="pt-3">
                <div className="rounded-xl p-[1px] bg-gradient-to-r from-sky-200 via-violet-200 to-pink-200 dark:from-indigo-600 dark:via-purple-600 dark:to-pink-600">
                  <div className="rounded-[11px] bg-white dark:bg-neutral-950 p-4">
                    <div
                      className="text-gray-700 dark:text-gray-300 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: apiResult.meaning
                          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                          .replace(/<br>/g, '<br />')
                          .replace(/\n/g, '<br />'),
                      }}
                    />
                  </div>
                </div>
              </div>
              {apiResult.example && (
                <div className="p-3 rounded-xl border border-sky-200 dark:border-neutral-800 bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-neutral-900 dark:to-neutral-900">
                  <div
                    className="text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{
                      __html: apiResult.example
                        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br />'),
                    }}
                  />
          </div>
              )}
              {apiResult.usage && (
                <div className="p-3 rounded-xl border border-violet-200 dark:border-neutral-700 bg-gradient-to-r from-violet-50 to-fuchsia-50 dark:from-neutral-950/60 dark:to-neutral-900/60">
                  <div
                    className="text-gray-700 dark:text-gray-300 text-sm"
                    dangerouslySetInnerHTML={{
                      __html: apiResult.usage
                        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br />'),
                    }}
                  />
                </div>
              )}

              {/* Inline actions for search result card */}
              <div className="pt-1 flex justify-end">
                <Button onClick={handleSaveApiResult} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  {t('save')}
                </Button>
              </div>
              </CardContent>
            </Card>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="max-w-2xl p-0 overflow-hidden border-0 rounded-2xl shadow-2xl">
              {/* Gradient header */}
              <div className="bg-gradient-to-br from-sky-200 via-violet-200 to-pink-200 dark:from-indigo-500 dark:via-purple-500 dark:to-pink-500">
                <div className="p-6 md:p-8 backdrop-blur-sm bg-white/40 dark:bg-black/10">
                  <DialogHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <DialogTitle className="text-slate-900 dark:text-white text-2xl md:text-3xl leading-tight">
                          {apiResult.word}
                        </DialogTitle>
                        <DialogDescription className="text-slate-700 dark:text-white/80 text-base md:text-lg mt-1">
                          {apiResult.reading}
                        </DialogDescription>
                      </div>
                      <span className="text-xs md:text-sm px-2 py-1 rounded-full bg-white/70 text-slate-900 dark:bg-white/20 dark:text-white">
                        {apiResult.kanji}
                      </span>
                    </div>
                  </DialogHeader>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 space-y-6 bg-white dark:bg-neutral-950">
                {/* Meaning */}
                <section className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Nghĩa</h4>
                  <div
                    className="prose prose-neutral dark:prose-invert max-w-none leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: apiResult.meaning
                        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                        .replace(/<br>/g, '<br />')
                        .replace(/\n/g, '<br />'),
                    }}
                  />
                </section>

                {/* Examples */}
                {apiResult.example && (
                  <section className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Ví dụ</h4>
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-4 md:p-5">
                      <div
                        className="text-neutral-700 dark:text-neutral-300"
                        dangerouslySetInnerHTML={{
                          __html: apiResult.example
                            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n/g, '<br />'),
                        }}
                      />
                    </div>
                  </section>
                )}

                {/* Usage */}
                {apiResult.usage && (
                  <section className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Cách dùng</h4>
                    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-4 md:p-5 bg-white dark:bg-neutral-950">
                      <div
                        className="text-sm text-neutral-700 dark:text-neutral-300"
                        dangerouslySetInnerHTML={{
                          __html: apiResult.usage
                            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n/g, '<br />'),
                        }}
                      />
                    </div>
                  </section>
                )}

                {/* Footer actions */}
                <div className="pt-2 flex justify-end gap-3">
                  <Button variant="default" onClick={handleSaveApiResult} className="bg-indigo-600 hover:bg-indigo-700 text-white">
                    {t('save')}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
        </div>
      </div>

    </div>
  );
};
