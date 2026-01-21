import React from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import { Users, DollarSign, Star } from 'lucide-react';

interface Consultant {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  price: string;
  experience: string;
}

export const BusinessConsultant: React.FC = () => {
  const { t } = useLanguage();

  const consultants: Consultant[] = [
    {
      id: '1',
      name: 'Akmal Karimov',
      specialty: 'Soliq maslahatchi',
      rating: 4.9,
      price: '200,000 so\'m/soat',
      experience: '10 yil',
    },
    {
      id: '2',
      name: 'Dilnoza Rahimova',
      specialty: 'Biznes strategiya',
      rating: 4.8,
      price: '250,000 so\'m/soat',
      experience: '8 yil',
    },
    {
      id: '3',
      name: 'Sardor Aliyev',
      specialty: 'Yuridik maslahat',
      rating: 4.7,
      price: '180,000 so\'m/soat',
      experience: '12 yil',
    },
    {
      id: '4',
      name: 'Nigora Toshmatova',
      specialty: 'Marketing strategiya',
      rating: 4.9,
      price: '220,000 so\'m/soat',
      experience: '7 yil',
    },
  ];

  return (
    <Card className="h-[calc(100vh-12rem)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          {t.businessConsultantTitle}
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          {t.premiumService}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[calc(100vh-18rem)]">
          <div className="grid gap-4">
            {consultants.map((consultant) => (
              <Card key={consultant.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                        {consultant.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-lg mb-1">{consultant.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{consultant.specialty}</p>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{consultant.rating}</span>
                        </div>
                        <Badge variant="outline">{consultant.experience}</Badge>
                        <span className="text-sm text-gray-600">{consultant.price}</span>
                      </div>
                      <Button size="sm" className="w-full sm:w-auto">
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
  );
};
