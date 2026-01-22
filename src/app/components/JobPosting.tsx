import React, { useEffect, useState } from 'react';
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
import { api } from '@/app/lib/api';

interface Job {
  id: string;
  title: string;
  description: string;
  salary: string;
  location: string;
  postedDate: string;
}

interface JobPostingProps {
  mode?: 'view' | 'create';
}

export const JobPosting: React.FC<JobPostingProps> = ({ mode = 'view' }) => {
  const { t } = useLanguage();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    salary: '',
    location: '',
  });

  useEffect(() => {
    setLoading(true);
    api.jobs
      .list()
      .then(({ jobs }) => setJobs(jobs as Job[]))
      .catch((err: any) => setError(err?.message || 'Failed to load jobs'))
      .finally(() => setLoading(false));
  }, []);

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { job } = await api.jobs.create(newJob);
      setJobs((prev) => [job as Job, ...prev]);
      setNewJob({ title: '', description: '', salary: '', location: '' });
    } catch (err: any) {
      setError(err?.message || 'Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'create') {
    return (
      <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
        <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
          <CardTitle className="flex items-center gap-2 text-white">
            <Plus className="w-5 h-5" />
            Vakansiya joylash
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-md bg-red-50 text-red-700 text-sm border border-red-200">
              {error}
            </div>
          )}
          <form onSubmit={handleCreateJob} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="job-title" className="text-gray-700 font-medium">
                {t.jobTitle}
              </Label>
              <Input
                id="job-title"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                required
                className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Masalan: Sotuvchi, Buxgalter..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-description" className="text-gray-700 font-medium">
                {t.jobDescription}
              </Label>
              <Textarea
                id="job-description"
                rows={5}
                value={newJob.description}
                onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                required
                className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                placeholder="Ish tavsifini batafsil yozing..."
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="job-salary" className="text-gray-700 font-medium">
                  {t.salary}
                </Label>
                <Input
                  id="job-salary"
                  placeholder="3,000,000 - 5,000,000 so'm"
                  value={newJob.salary}
                  onChange={(e) => setNewJob({ ...newJob, salary: e.target.value })}
                  required
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="job-location" className="text-gray-700 font-medium">
                  {t.location}
                </Label>
                <Input
                  id="job-location"
                  placeholder="Toshkent"
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                  required
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg h-12 text-base font-semibold"
              disabled={loading}
            >
              <Plus className="w-5 h-5 mr-2" />
              {loading ? 'Yuklanmoqda...' : t.postJob}
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="p-4 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
          {error}
        </div>
      )}
      {loading && jobs.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-500">Vakansiyalar yuklanmoqda...</p>
        </div>
      )}
      {!loading && jobs.length === 0 && (
        <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
          <CardContent className="pt-6 text-center py-12">
            <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Hozircha vakansiyalar mavjud emas</p>
          </CardContent>
        </Card>
      )}
      <div className="grid gap-4">
        {jobs.map((job) => (
          <Card
            key={job.id}
            className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 border-0 shadow-md hover:scale-[1.02]"
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                <Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                  Yangi
                </Badge>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">{job.description}</p>
              <div className="flex flex-wrap gap-3 mb-4">
                <Badge variant="secondary" className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold">{job.salary}</span>
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1.5 px-3 py-1 border-gray-300">
                  <MapPin className="w-4 h-4" />
                  <span className="font-medium">{job.location}</span>
                </Badge>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  E'lon berilgan: {new Date(job.postedDate).toLocaleDateString('uz-UZ')}
                </p>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                >
                  Batafsil
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
