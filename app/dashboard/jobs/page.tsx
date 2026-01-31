'use client';

import { useApp } from '@/lib/context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function JobsPage() {
  const { currentUser, jobs } = useApp();

  if (!currentUser) return null;

  const myJobs = jobs.filter((j) => j.buyerId === currentUser.id);
  const openJobs = myJobs.filter((j) => j.status === 'open');
  const inProgressJobs = myJobs.filter((j) => j.status === 'in_progress');
  const completedJobs = myJobs.filter((j) => j.status === 'completed');

  const JobCard = ({ job }: { job: typeof myJobs[0] }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base">{job.title}</CardTitle>
            <CardDescription className="line-clamp-2">
              {job.description}
            </CardDescription>
          </div>
          <Badge className="capitalize">{job.status}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-3">
          <div>
            <p className="text-muted-foreground">Budget</p>
            <p className="font-semibold">
              ${job.budget.toLocaleString()} {job.currency}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Timeline</p>
            <p className="font-semibold">
              {Math.ceil((job.endDate.getTime() - job.startDate.getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Sellers Matched</p>
            <p className="font-semibold">{job.topSellers.length}</p>
          </div>
        </div>
        <Link href={`/dashboard/jobs/${job.id}`} className="block">
          <Button className="w-full bg-transparent" variant="outline">
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Jobs</h1>
          <p className="text-muted-foreground">Manage and track your job postings</p>
        </div>
        <Link href="/dashboard/jobs/new">
          <Button>Create New Job</Button>
        </Link>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">
            All ({myJobs.length})
          </TabsTrigger>
          <TabsTrigger value="open">
            Open ({openJobs.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress ({inProgressJobs.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedJobs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="grid gap-4 md:grid-cols-2">
          {myJobs.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No jobs yet</p>
                <Link href="/dashboard/jobs/new" className="mt-4">
                  <Button>Create Your First Job</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            myJobs.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </TabsContent>

        <TabsContent value="open" className="grid gap-4 md:grid-cols-2">
          {openJobs.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No open jobs</p>
              </CardContent>
            </Card>
          ) : (
            openJobs.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </TabsContent>

        <TabsContent value="in-progress" className="grid gap-4 md:grid-cols-2">
          {inProgressJobs.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No jobs in progress</p>
              </CardContent>
            </Card>
          ) : (
            inProgressJobs.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </TabsContent>

        <TabsContent value="completed" className="grid gap-4 md:grid-cols-2">
          {completedJobs.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <p className="text-muted-foreground">No completed jobs</p>
              </CardContent>
            </Card>
          ) : (
            completedJobs.map((job) => <JobCard key={job.id} job={job} />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
