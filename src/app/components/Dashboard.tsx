import React, { useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/app/components/ui/dropdown-menu';
import { AIAssistant } from './AIAssistant';
import { NewsSection } from './NewsSection';
import { BusinessConsultant } from './BusinessConsultant';
import { JobPosting } from './JobPosting';
import {
  Bot,
  Newspaper,
  Users,
  Briefcase,
  User,
  Wallet,
  LogOut,
  Menu,
  Building2,
} from 'lucide-react';

interface DashboardProps {
  user: { name: string; email: string; businessType: string };
  onLogout: () => void;
}

type Section = 'ai' | 'news' | 'consultant' | 'jobs';

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<Section>('ai');

  const sections = [
    { id: 'ai' as const, icon: Bot, label: t.aiAssistant },
    { id: 'news' as const, icon: Newspaper, label: t.news },
    { id: 'consultant' as const, icon: Users, label: t.businessConsultant },
    { id: 'jobs' as const, icon: Briefcase, label: t.jobPosting },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'ai':
        return <AIAssistant />;
      case 'news':
        return <NewsSection />;
      case 'consultant':
        return <BusinessConsultant />;
      case 'jobs':
        return <JobPosting />;
      default:
        return <AIAssistant />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl">BiznesMentor</h1>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-2">
              {sections.map((section) => (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? 'default' : 'ghost'}
                  onClick={() => setActiveSection(section.id)}
                  className="gap-2"
                >
                  <section.icon className="w-4 h-4" />
                  {section.label}
                </Button>
              ))}
            </nav>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-blue-100 text-blue-600">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div>
                    <p className="text-sm">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="w-4 h-4 mr-2" />
                  {t.profile}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Building2 className="w-4 h-4 mr-2" />
                  {user.businessType}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Wallet className="w-4 h-4 mr-2" />
                  {t.wallet}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  {t.logout}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu */}
          <nav className="md:hidden mt-3 flex gap-2 overflow-x-auto pb-2">
            {sections.map((section) => (
              <Button
                key={section.id}
                variant={activeSection === section.id ? 'default' : 'outline'}
                onClick={() => setActiveSection(section.id)}
                size="sm"
                className="gap-2 flex-shrink-0"
              >
                <section.icon className="w-4 h-4" />
                {section.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {renderSection()}
      </main>
    </div>
  );
};
