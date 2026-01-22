import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Newspaper, ExternalLink } from 'lucide-react';
import { api } from '@/app/lib/api';

interface NewsItem {
  id: string;
  title: string;
  source: string;
  date: string;
  excerpt: string;
  url: string;
}

export const NewsSection: React.FC = () => {
  const { t } = useLanguage();

  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    setLoading(true);
    api.news
      .list()
      .then(({ items }) => setItems(items as NewsItem[]))
      .catch((err: any) => setError(err?.message || 'Failed to load news'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="w-full h-full">
      <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0 h-full">
        <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-white text-2xl">
            <Newspaper className="w-6 h-6" />
            {t.latestNews}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
              {error}
            </div>
          )}
          {loading && items.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              <p className="mt-4 text-gray-500">Yangiliklar yuklanmoqda...</p>
            </div>
          )}
          <ScrollArea className="h-[calc(100vh-250px)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((news) => (
                <Card
                  key={news.id}
                  className="hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-purple-300 hover:scale-[1.02] bg-white"
                >
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        {news.source}
                      </Badge>
                      <span className="text-xs text-gray-500">{news.date}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-gray-800 line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-3 leading-relaxed">{news.excerpt}</p>
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-1 transition-colors"
                    >
                      Batafsil
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};
