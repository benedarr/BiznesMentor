import React from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Globe } from 'lucide-react';

interface LanguageSelectorProps {
  onComplete: () => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onComplete }) => {
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: 'uz' as const, name: t.uzbek, flag: '🇺🇿' },
    { code: 'ru' as const, name: t.russian, flag: '🇷🇺' },
    { code: 'en' as const, name: t.english, flag: '🇬🇧' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">BiznesMentor</CardTitle>
          <CardDescription className="text-base">{t.selectLanguage}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? 'default' : 'outline'}
                className="w-full justify-start text-lg h-14"
                onClick={() => setLanguage(lang.code)}
              >
                <span className="mr-3 text-2xl">{lang.flag}</span>
                <span>{lang.name}</span>
              </Button>
            ))}
          </div>
          <Button className="w-full" size="lg" onClick={onComplete}>
            {t.continue}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
