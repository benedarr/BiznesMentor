import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'uz' | 'ru' | 'en';

interface Translations {
  // Language Selector
  selectLanguage: string;
  uzbek: string;
  russian: string;
  english: string;
  continue: string;
  
  // Auth
  welcome: string;
  login: string;
  register: string;
  email: string;
  password: string;
  fullName: string;
  businessType: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  
  // Dashboard
  dashboard: string;
  aiAssistant: string;
  news: string;
  businessConsultant: string;
  jobPosting: string;
  profile: string;
  wallet: string;
  logout: string;
  
  // AI Assistant
  askQuestion: string;
  typeYourQuestion: string;
  send: string;
  aiWelcome: string;
  
  // News
  latestNews: string;
  
  // Business Consultant
  businessConsultantTitle: string;
  premiumService: string;
  selectConsultant: string;
  
  // Job Posting
  jobPostingTitle: string;
  createJob: string;
  myJobs: string;
  jobTitle: string;
  jobDescription: string;
  salary: string;
  location: string;
  postJob: string;
}

const translations: Record<Language, Translations> = {
  uz: {
    selectLanguage: "Tilni tanlang",
    uzbek: "O'zbek",
    russian: "Русский",
    english: "English",
    continue: "Davom etish",
    
    welcome: "Biznes Mentor platformasiga xush kelibsiz",
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    email: "Email",
    password: "Parol",
    fullName: "To'liq ism",
    businessType: "Biznes turi",
    alreadyHaveAccount: "Akkauntingiz bormi?",
    dontHaveAccount: "Akkauntingiz yo'qmi?",
    
    dashboard: "Bosh sahifa",
    aiAssistant: "AI Yordamchi",
    news: "Yangiliklar",
    businessConsultant: "Biznes Maslahatchi",
    jobPosting: "Ishchi yollash",
    profile: "Profil",
    wallet: "Hamyon",
    logout: "Chiqish",
    
    askQuestion: "Savolingizni bering",
    typeYourQuestion: "Savolingizni kiriting...",
    send: "Yuborish",
    aiWelcome: "Salom! Men sizning tadbirkorlik bo'yicha AI yordamchingizman. Men my.gov.uz, soliq.uz, lex.uz va hokimliklar saytlaridan ma'lumot berishga tayyorman.",
    
    latestNews: "So'nggi yangiliklar",
    
    businessConsultantTitle: "Biznes Maslahatchilar",
    premiumService: "Pullik xizmat",
    selectConsultant: "Maslahatchi tanlash",
    
    jobPostingTitle: "Ishchi yollash",
    createJob: "Vakansiya yaratish",
    myJobs: "Mening vakansiyalarim",
    jobTitle: "Lavozim nomi",
    jobDescription: "Ish tavsifi",
    salary: "Maosh",
    location: "Manzil",
    postJob: "E'lon berish",
  },
  ru: {
    selectLanguage: "Выберите язык",
    uzbek: "O'zbek",
    russian: "Русский",
    english: "English",
    continue: "Продолжить",
    
    welcome: "Добро пожаловать на платформу Бизнес Ментор",
    login: "Войти",
    register: "Регистрация",
    email: "Email",
    password: "Пароль",
    fullName: "Полное имя",
    businessType: "Тип бизнеса",
    alreadyHaveAccount: "Уже есть аккаунт?",
    dontHaveAccount: "Нет аккаунта?",
    
    dashboard: "Главная",
    aiAssistant: "AI Помощник",
    news: "Новости",
    businessConsultant: "Бизнес Консультант",
    jobPosting: "Вакансии",
    profile: "Профиль",
    wallet: "Кошелёк",
    logout: "Выход",
    
    askQuestion: "Задайте вопрос",
    typeYourQuestion: "Введите ваш вопрос...",
    send: "Отправить",
    aiWelcome: "Здравствуйте! Я ваш AI помощник по предпринимательству. Готов предоставить информацию с my.gov.uz, soliq.uz, lex.uz и сайтов хокимиятов.",
    
    latestNews: "Последние новости",
    
    businessConsultantTitle: "Бизнес Консультанты",
    premiumService: "Платная услуга",
    selectConsultant: "Выбрать консультанта",
    
    jobPostingTitle: "Публикация вакансий",
    createJob: "Создать вакансию",
    myJobs: "Мои вакансии",
    jobTitle: "Название должности",
    jobDescription: "Описание работы",
    salary: "Зарплата",
    location: "Местоположение",
    postJob: "Опубликовать",
  },
  en: {
    selectLanguage: "Select Language",
    uzbek: "O'zbek",
    russian: "Русский",
    english: "English",
    continue: "Continue",
    
    welcome: "Welcome to Business Mentor Platform",
    login: "Login",
    register: "Register",
    email: "Email",
    password: "Password",
    fullName: "Full Name",
    businessType: "Business Type",
    alreadyHaveAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    
    dashboard: "Dashboard",
    aiAssistant: "AI Assistant",
    news: "News",
    businessConsultant: "Business Consultant",
    jobPosting: "Job Posting",
    profile: "Profile",
    wallet: "Wallet",
    logout: "Logout",
    
    askQuestion: "Ask a Question",
    typeYourQuestion: "Type your question...",
    send: "Send",
    aiWelcome: "Hello! I'm your AI assistant for entrepreneurship. Ready to provide information from my.gov.uz, soliq.uz, lex.uz and hokimiyat websites.",
    
    latestNews: "Latest News",
    
    businessConsultantTitle: "Business Consultants",
    premiumService: "Premium Service",
    selectConsultant: "Select Consultant",
    
    jobPostingTitle: "Job Posting",
    createJob: "Create Job",
    myJobs: "My Jobs",
    jobTitle: "Job Title",
    jobDescription: "Job Description",
    salary: "Salary",
    location: "Location",
    postJob: "Post Job",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'uz';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
