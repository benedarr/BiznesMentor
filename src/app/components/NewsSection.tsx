import React from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Newspaper, ExternalLink } from 'lucide-react';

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

  const mockNews: NewsItem[] = [
    {
      id: '1',
      title: "Yangi soliq imtiyozlari kichik biznes uchun",
      source: 'soliq.uz',
      date: '2026-01-20',
      excerpt: 'Kichik biznes subyektlari uchun yangi soliq imtiyozlari joriy etildi...',
      url: 'https://soliq.uz',
    },
    {
      id: '2',
      title: "Elektron xizmatlar yangilanishi",
      source: 'my.gov.uz',
      date: '2026-01-19',
      excerpt: 'My.gov.uz platformasida yangi elektron xizmatlar qo\'shildi...',
      url: 'https://my.gov.uz',
    },
    {
      id: '3',
      title: "Biznes uchun yangi qonunchilik",
      source: 'lex.uz',
      date: '2026-01-18',
      excerpt: 'Tadbirkorlik faoliyatini tartibga soluvchi yangi qonunlar...',
      url: 'https://lex.uz',
    },
    {
      id: '4',
      title: "Toshkent shahar hokimligi e\'loni",
      source: 'Hokimlik',
      date: '2026-01-17',
      excerpt: 'Biznes subyektlari uchun yangi qo\'llab-quvvatlash dasturi...',
      url: '#',
    },
  ];

  return (
    <Card className="h-[calc(100vh-12rem)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Newspaper className="w-5 h-5" />
          {t.latestNews}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[calc(100vh-18rem)]">
          <div className="space-y-4">
            {mockNews.map((news) => (
              <Card key={news.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{news.source}</Badge>
                    <span className="text-xs text-gray-500">{news.date}</span>
                  </div>
                  <h3 className="text-lg mb-2">{news.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{news.excerpt}</p>
                  <a
                    href={news.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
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
  );
};
