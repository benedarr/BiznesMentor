import React, { useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Button } from '@/app/components/ui/button';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';
import { JobPosting } from './JobPosting';
import { BusinessConsultant } from './BusinessConsultant';
import { AIAssistant } from './AIAssistant';
import { NewsSection } from './NewsSection';
import { JobSearch } from './JobSearch';
import {
  Briefcase,
  User,
  Wallet,
  LogOut,
  Building2,
  Search,
  Plus,
  TrendingUp,
  Users,
  Bot,
  Newspaper,
} from 'lucide-react';

interface DashboardProps {
  user: { name: string; email: string; businessType: string } | null;
  onLogout: () => void;
  onOpenAuth: (type: 'login' | 'register') => void;
}

type Category = 'business' | 'worker' | 'news';
type BusinessSection = 'consultant' | 'post-job';
type WorkerSection = 'job-search' | 'ai';

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onOpenAuth }) => {
  const { language, setLanguage, t } = useLanguage();
  const [category, setCategory] = useState<Category>('business');
  const [businessSection, setBusinessSection] = useState<BusinessSection>('consultant');
  const [workerSection, setWorkerSection] = useState<WorkerSection>('job-search');

  const languages = [
    { code: 'uz' as const, name: t.uzbek, flag: '🇺🇿', short: 'UZ' },
    { code: 'ru' as const, name: t.russian, flag: '🇷🇺', short: 'RU' },
    { code: 'en' as const, name: t.english, flag: '🇬🇧', short: 'EN' },
  ];

  const businessSections = [
    { id: 'consultant' as const, icon: Users, label: 'Biznes maslahatchi' },
    { id: 'post-job' as const, icon: Plus, label: 'Vakansiya joylash' },
  ];

  const workerSections = [
    { id: 'job-search' as const, icon: Search, label: 'Vakansiyalar qidiruvi' },
    { id: 'ai' as const, icon: Bot, label: 'Yordamchi AI' },
  ];

  const handleLogout = () => {
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Top Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl blur-sm opacity-50"></div>
                <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-xl shadow-lg">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  BiznesMentor
                </h1>
                <p className="text-xs text-gray-500">Tadbirkorlik va Ishchi Platformasi</p>
              </div>
            </div>

            {/* Right side: Language, Login/Register or User Menu */}
            <div className="flex items-center gap-3">
              {/* Language Selector - "UZ" ko'rinishida */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-blue-50 font-semibold">
                    <span className="text-blue-600">
                      {languages.find(l => l.code === language)?.short || 'UZ'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        localStorage.setItem('language', lang.code);
                        // Til o'zgarganda sahifani yangilash
                        setTimeout(() => window.location.reload(), 100);
                      }}
                      className={language === lang.code ? 'bg-blue-50 font-medium' : ''}
                    >
                      <span className="mr-2 text-lg">{lang.flag}</span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Auth buttons or User menu */}
              {user ? (
                <Button 
                  variant="ghost" 
                  className="gap-2 hover:bg-blue-50"
                  onClick={handleLogout}
                >
                  <Avatar className="w-8 h-8 border-2 border-blue-200">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline font-medium">{user.name}</span>
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onOpenAuth('login')}
                    className="hover:bg-blue-50 hover:border-blue-300"
                  >
                    {t.login}
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => onOpenAuth('register')}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
                  >
                    {t.register}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-73px)]">
        {/* Vertical Sidebar */}
        <aside className="w-64 bg-white/80 backdrop-blur-md border-r border-gray-200/50 shadow-sm">
          <nav className="p-4 space-y-4">
            {/* Category Selector */}
            <div className="space-y-2">
              <Button
                variant={category === 'business' ? 'default' : 'outline'}
                onClick={() => {
                  setCategory('business');
                  setBusinessSection('consultant');
                }}
                className={`w-full justify-start gap-3 h-12 ${
                  category === 'business'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                    : 'hover:bg-blue-50'
                }`}
              >
                <TrendingUp className="w-5 h-5" />
                <span className="font-medium">Tadbirkorlik</span>
              </Button>
              <Button
                variant={category === 'worker' ? 'default' : 'outline'}
                onClick={() => {
                  setCategory('worker');
                  setWorkerSection('job-search');
                }}
                className={`w-full justify-start gap-3 h-12 ${
                  category === 'worker'
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
                    : 'hover:bg-green-50'
                }`}
              >
                <Briefcase className="w-5 h-5" />
                <span className="font-medium">Ishchi</span>
              </Button>
              <Button
                variant={category === 'news' ? 'default' : 'outline'}
                onClick={() => {
                  setCategory('news');
                }}
                className={`w-full justify-start gap-3 h-12 ${
                  category === 'news'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'hover:bg-purple-50'
                }`}
              >
                <Newspaper className="w-5 h-5" />
                <span className="font-medium">Yangiliklar</span>
              </Button>
            </div>

            {/* Business Sections */}
            {category === 'business' && (
              <div className="space-y-2 pt-2 border-t border-gray-200">
                {businessSections.map((section) => (
                  <Button
                    key={section.id}
                    variant={businessSection === section.id ? 'default' : 'ghost'}
                    onClick={() => setBusinessSection(section.id)}
                    className={`w-full justify-start gap-3 h-12 ${
                      businessSection === section.id
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md hover:from-blue-700 hover:to-indigo-700'
                        : 'hover:bg-blue-50 text-gray-700'
                    }`}
                  >
                    <section.icon className="w-5 h-5" />
                    <span className="font-medium">{section.label}</span>
                  </Button>
                ))}
              </div>
            )}

            {/* Worker Sections */}
            {category === 'worker' && (
              <div className="space-y-2 pt-2 border-t border-gray-200">
                {workerSections.map((section) => (
                  <Button
                    key={section.id}
                    variant={workerSection === section.id ? 'default' : 'ghost'}
                    onClick={() => setWorkerSection(section.id)}
                    className={`w-full justify-start gap-3 h-12 ${
                      workerSection === section.id
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md hover:from-green-700 hover:to-emerald-700'
                        : 'hover:bg-green-50 text-gray-700'
                    }`}
                  >
                    <section.icon className="w-5 h-5" />
                    <span className="font-medium">{section.label}</span>
                  </Button>
                ))}
              </div>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 flex flex-col">
          {user ? (
            <div className="w-full flex-1 flex flex-col">
              {/* Business Sections */}
              {category === 'business' && (
                <div className="w-full flex-1">
                  {businessSection === 'consultant' && <BusinessConsultant />}
                  {businessSection === 'post-job' && <JobPosting mode="create" />}
                </div>
              )}

              {/* Worker Sections */}
              {category === 'worker' && (
                <div className="w-full flex-1">
                  {workerSection === 'job-search' && <JobSearch />}
                  {workerSection === 'ai' && <AIAssistant />}
                </div>
              )}

              {/* News Section */}
              {category === 'news' && (
                <div className="w-full flex-1">
                  <NewsSection />
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center min-h-[60vh] flex-1">
              <div className="text-center max-w-md">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl blur-xl opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 to-indigo-600 p-6 rounded-2xl shadow-2xl">
                    <Building2 className="w-16 h-16 text-white mx-auto" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  BiznesMentor
                </h2>
                <p className="text-gray-600 mb-8 text-lg">{t.welcome}</p>
                <p className="text-sm text-gray-500 mb-6">
                  Vakansiyalarni ko'rish yoki vakansiya joylash uchun tizimga kiring
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
