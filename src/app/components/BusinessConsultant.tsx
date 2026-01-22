import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import { Users, DollarSign, Star } from 'lucide-react';
import { api } from '@/app/lib/api';

interface Consultant {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  price: string;
  experience: string;
  description?: string;
  phone?: string;
  email?: string;
}

export const BusinessConsultant: React.FC = () => {
  const { t } = useLanguage();
  const [consultants, setConsultants] = useState<Consultant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadConsultants();
  }, []);

  const loadConsultants = async () => {
    setLoading(true);
    try {
      const { consultants } = await api.consultants.list();
      setConsultants(consultants as Consultant[]);
    } catch (err: any) {
      setError(err?.message || 'Maslahatchilarni yuklashda xatolik');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full">
      <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0 h-full">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-white text-2xl">
            <Users className="w-6 h-6" />
            {t.businessConsultantTitle}
          </CardTitle>
          <CardDescription className="flex items-center gap-2 text-white/90">
            <DollarSign className="w-4 h-4" />
            {t.premiumService}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
              {error}
            </div>
          )}
          {loading && consultants.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-500">Maslahatchilar yuklanmoqda...</p>
            </div>
          )}
          <ScrollArea className="h-[calc(100vh-250px)]">
            <div className="grid gap-4">
              {consultants.map((consultant) => (
                <Card key={consultant.id} className="hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-300">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-20 h-20 border-2 border-blue-200">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xl font-semibold">
                          {consultant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1 text-gray-800">{consultant.name}</h3>
                        <p className="text-base text-gray-600 mb-3 font-medium">{consultant.specialty}</p>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{consultant.rating}</span>
                          </div>
                          <Badge variant="outline" className="border-blue-300">{consultant.experience}</Badge>
                          <span className="text-sm font-semibold text-blue-600">{consultant.price}</span>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md"
                        >
                          {t.selectConsultant}
                        </Button>
                      </div>
                    </div>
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
