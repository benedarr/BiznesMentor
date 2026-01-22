import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Briefcase, Search, MapPin, DollarSign, Clock, Filter } from 'lucide-react';
import { api } from '@/app/lib/api';

interface Job {
  id: string;
  title: string;
  description: string;
  salary: string;
  location: string;
  postedDate: string;
}

export const JobSearch: React.FC = () => {
  const { t } = useLanguage();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLocation, setFilterLocation] = useState('');

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const { jobs } = await api.jobs.listAll();
      setAllJobs(jobs as Job[]);
      setJobs(jobs as Job[]);
    } catch (err: any) {
      setError(err?.message || 'Vakansiyalarni yuklashda xatolik');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    let filtered = [...allJobs];
    
    if (searchQuery) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (filterLocation) {
      filtered = filtered.filter((job) =>
        job.location.toLowerCase().includes(filterLocation.toLowerCase())
      );
    }
    
    setJobs(filtered);
  };

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <Card className="bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white text-2xl">
            <Search className="w-6 h-6" />
            Vakansiyalar qidiruvi
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/90">Qidiruv</label>
              <Input
                placeholder="Lavozim nomi yoki tavsif..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="bg-white/90 border-0"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/90">Manzil</label>
              <Input
                placeholder="Shahar..."
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="bg-white/90 border-0"
              />
            </div>
            <div className="flex items-end">
              <Button
                onClick={handleSearch}
                className="w-full bg-white text-green-600 hover:bg-white/90 font-semibold h-10"
              >
                <Search className="w-4 h-4 mr-2" />
                Qidirish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Tabs defaultValue="search" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="search">Qidiruv natijalari</TabsTrigger>
          <TabsTrigger value="history">Vakansiyalar tarixi</TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="mt-6">
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-50 text-red-700 border border-red-200">
              {error}
            </div>
          )}
          {loading && jobs.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              <p className="mt-4 text-gray-500">Vakansiyalar yuklanmoqda...</p>
            </div>
          )}
          {!loading && jobs.length === 0 && (
            <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
              <CardContent className="pt-6 text-center py-12">
                <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Vakansiyalar topilmadi</p>
              </CardContent>
            </Card>
          )}
          <div className="grid gap-4">
            {jobs.map((job) => (
              <Card
                key={job.id}
                className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border-0 shadow-md hover:scale-[1.01]"
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                      Yangi
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed">{job.description}</p>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 border border-green-200">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold">{job.salary}</span>
                    </Badge>
                    <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1 border-gray-300">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">{job.location}</span>
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {new Date(job.postedDate).toLocaleDateString('uz-UZ')}
                    </div>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                    >
                      Batafsil
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Vakansiyalar tarixi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {allJobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800 mb-1">{job.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{job.description.substring(0, 100)}...</p>
                          <div className="flex gap-2 text-xs text-gray-500">
                            <span>{job.location}</span>
                            <span>•</span>
                            <span>{job.salary}</span>
                            <span>•</span>
                            <span>{new Date(job.postedDate).toLocaleDateString('uz-UZ')}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {allJobs.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Hozircha tarix mavjud emas
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
