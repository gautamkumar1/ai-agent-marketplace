'use client';

import { useApp } from '@/lib/context';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function JobDetailsPage() {
  const params = useParams();
  const jobId = params.id as string;
  const { jobs, getSellerProfile } = useApp();

  const job = jobs.find((j) => j.id === jobId);

  if (!job) {
    return (
      <div className="flex items-center justify-center p-8">
        <p>Job not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link href="/dashboard/jobs" className="text-sm text-primary hover:underline">
          ← Back to Jobs
        </Link>
        <h1 className="mt-2 text-3xl font-bold">{job.title}</h1>
        <p className="text-muted-foreground">{job.description}</p>
      </div>

      {/* Job Details */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${job.budget.toLocaleString()} {job.currency}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm">
              {job.startDate.toLocaleDateString()} to{' '}
              {job.endDate.toLocaleDateString()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="capitalize">{job.status}</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="requirements" className="space-y-4">
        <TabsList>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="topSellers">Top {job.topSellers.length} Sellers</TabsTrigger>
          <TabsTrigger value="terms">Payment Terms</TabsTrigger>
        </TabsList>

        <TabsContent value="requirements" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Job Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Minimum Rating
                  </p>
                  <p className="text-lg font-semibold">{job.minRating}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Min. Completed Jobs
                  </p>
                  <p className="text-lg font-semibold">{job.minCompletedJobs}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    License Required
                  </p>
                  <p className="text-lg font-semibold">
                    {job.licenseRequired ? 'Yes' : 'No'}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    References Required
                  </p>
                  <p className="text-lg font-semibold">
                    {job.referencesRequired ? 'Yes' : 'No'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topSellers" className="space-y-3">
          {job.topSellers.map((seller, idx) => {
            const profile = getSellerProfile(seller.sellerId);
            return (
              <Card key={seller.sellerId}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-base">
                      #{idx + 1} - {seller.sellerName}
                    </CardTitle>
                    <CardDescription>
                      Match Score: {(seller.matchScore * 100).toFixed(0)}%
                    </CardDescription>
                  </div>
                  <Badge className="capitalize">{seller.negotiationStatus}</Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                    <div>
                      <p className="text-muted-foreground">Proposed Price</p>
                      <p className="font-semibold">
                        ${seller.price.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Rating</p>
                      <p className="font-semibold">{seller.rating}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Jobs Completed</p>
                      <p className="font-semibold">{seller.completedJobs}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Earnings</p>
                      <p className="font-semibold">
                        ${profile?.totalEarned.toLocaleString() || 0}
                      </p>
                    </div>
                  </div>
                  <Link href={`/dashboard/negotiations?seller=${seller.sellerId}&job=${job.id}`}>
                    <Button className="w-full" size="sm">
                      {seller.negotiationStatus === 'negotiating'
                        ? 'Continue Negotiation'
                        : 'Start Negotiation'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="terms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Terms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Payment Schedule
                </p>
                <p className="text-lg font-semibold">{job.paymentSchedule}</p>
                <p className="text-xs text-muted-foreground">
                  (Percentage payments at each milestone)
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
