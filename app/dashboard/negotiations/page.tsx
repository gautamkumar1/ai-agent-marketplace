'use client';

import { useApp } from '@/lib/context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NegotiationsPage() {
  const { currentUser, negotiations, jobs } = useApp();

  if (!currentUser) return null;

  const userNegotiations = negotiations.filter(
    (n) =>
      (n.buyerId === currentUser.id && currentUser.role === 'buyer') ||
      (n.sellerId === currentUser.id && currentUser.role === 'seller')
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'expired':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Negotiations</h1>
        <p className="text-muted-foreground">
          Track and manage your ongoing negotiations
        </p>
      </div>

      {userNegotiations.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-muted-foreground">No active negotiations yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {userNegotiations.map((neg) => {
            const job = jobs.find((j) => j.id === neg.jobId);
            const otherParty = currentUser.role === 'buyer'
              ? jobs.find((j) => j.id === neg.jobId)?.topSellers.find(
                  (s) => s.sellerId === neg.sellerId
                )?.sellerName
              : 'Buyer';

            return (
              <Card key={neg.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{job?.title}</CardTitle>
                      <CardDescription>with {otherParty}</CardDescription>
                    </div>
                    <Badge
                      className={`capitalize ${getStatusColor(neg.status)}`}
                    >
                      {neg.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Current Offer</p>
                      <p className="font-semibold">
                        ${neg.currentOffer.price.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Round</p>
                      <p className="font-semibold">
                        {neg.round} / {neg.maxRounds}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">
                      Payment: {neg.currentOffer.paymentSchedule}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {neg.currentOffer.terms}
                    </p>
                  </div>

                  <Link href={`/dashboard/negotiations/${neg.id}`} className="block">
                    <Button className="w-full bg-transparent" variant="outline">
                      {neg.status === 'pending'
                        ? 'Review & Respond'
                        : 'View Details'}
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
