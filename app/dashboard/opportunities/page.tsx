'use client';

import { useApp } from '@/lib/context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function OpportunitiesPage() {
  const { currentUser, jobs } = useApp();

  if (!currentUser || currentUser.role !== 'seller') return null;

  const matchedJobs = jobs.filter((j) =>
    j.topSellers.some((s) => s.sellerId === currentUser.id)
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Job Opportunities</h1>
        <p className="text-muted-foreground">
          All jobs matching your skills and experience
        </p>
      </div>

      {matchedJobs.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">No opportunities yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {matchedJobs.map((job) => {
            const match = job.topSellers.find((s) => s.sellerId === currentUser.id);
            const rank = job.topSellers.findIndex((s) => s.sellerId === currentUser.id) + 1;

            return (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-muted-foreground">
                          Rank #{rank} of {job.topSellers.length}
                        </span>
                      </div>
                      <CardTitle className="mt-1 text-base">{job.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {job.description}
                      </CardDescription>
                    </div>
                    <Badge className="capitalize">{job.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Budget</p>
                      <p className="font-semibold">
                        ${job.budget.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Your Match</p>
                      <p className="font-semibold">
                        {(match?.matchScore || 0) * 100}%
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Timeline</p>
                      <p className="font-semibold">
                        {Math.ceil((job.endDate.getTime() - job.startDate.getTime()) / (1000 * 60 * 60 * 24))} days
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Your Offer</p>
                      <p className="font-semibold">
                        ${match?.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs text-muted-foreground">
                      Status: <span className="capitalize font-medium">{match?.negotiationStatus}</span>
                    </p>
                  </div>

                  <Link href={`/dashboard/opportunities/${job.id}`} className="block">
                    <Button className="w-full bg-transparent" variant="outline">
                      {match?.negotiationStatus === 'negotiating'
                        ? 'Continue Negotiation'
                        : match?.negotiationStatus === 'accepted'
                        ? 'View Deal'
                        : 'Start Negotiating'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
