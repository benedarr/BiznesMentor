import React, { useState } from 'react';
import { useLanguage } from '@/app/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Badge } from '@/app/components/ui/badge';
import { Briefcase, Plus, MapPin, DollarSign } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  description: string;
  salary: string;
  location: string;
  postedDate: string;
}

export const JobPosting: React.FC = () => {
  const { t } = useLanguage();
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: 'Sotuvchi',
      description: 'Savdo korxonasiga tajribali sotuvchi kerak',
      salary: '3,000,000 - 5,000,000 so\'m',
      location: 'Toshkent',
      postedDate: '2026-01-15',
    },
    {
      id: '2',
      title: 'Buxgalter',
      description: 'O\'rta biznes uchun buxgalter (1C dasturida ishlash ko\'nikmalari talab etiladi)',
      salary: '4,000,000 - 6,000,000 so\'m',
      location: 'Samarqand',
      postedDate: '2026-01-18',
    },
  ]);

  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    salary: '',
    location: '',
  });

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    const job: Job = {
      id: Date.now().toString(),
      ...newJob,
      postedDate: new Date().toISOString().split('T')[0],
    };
    setJobs([job, ...jobs]);
    setNewJob({ title: '', description: '', salary: '', location: '' });
  };

  return (
    <Card className="h-[calc(100vh-12rem)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Briefcase className="w-5 h-5" />
          {t.jobPostingTitle}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="list" className="h-[calc(100vh-18rem)]">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">{t.myJobs}</TabsTrigger>
            <TabsTrigger value="create">{t.createJob}</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="h-[calc(100%-3rem)]">
            <ScrollArea className="h-full">
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Card key={job.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <h3 className="text-lg mb-2">{job.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          {job.salary}
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {job.location}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500">
                        E'lon berilgan: {job.postedDate}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="create" className="h-[calc(100%-3rem)]">
            <ScrollArea className="h-full">
              <form onSubmit={handleCreateJob} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="job-title">{t.jobTitle}</Label>
                  <Input
                    id="job-title"
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job-description">{t.jobDescription}</Label>
                  <Textarea
                    id="job-description"
                    rows={4}
                    value={newJob.description}
                    onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job-salary">{t.salary}</Label>
                  <Input
                    id="job-salary"
                    placeholder="3,000,000 - 5,000,000 so'm"
                    value={newJob.salary}
                    onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job-location">{t.location}</Label>
                  <Input
                    id="job-location"
                    placeholder="Toshkent"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  {t.postJob}
                </Button>
              </form>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
