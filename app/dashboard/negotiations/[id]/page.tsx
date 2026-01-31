'use client';

import { useApp } from '@/lib/context';
import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import Link from 'next/link';
import type { NegotiationOffer } from '@/lib/types';

export default function NegotiationDetailsPage() {
  const params = useParams();
  const negotiationId = params.id as string;
  const {
    negotiations,
    jobs,
    submitCounterOffer,
    acceptOffer,
    rejectOffer,
    currentUser,
  } = useApp();

  const negotiation = negotiations.find((n) => n.id === negotiationId);
  const job = negotiation ? jobs.find((j) => j.id === negotiation.jobId) : null;

  const [counterPrice, setCounterPrice] = useState('');
  const [counterTerms, setCounterTerms] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!negotiation || !job) {
    return <div className="flex items-center justify-center p-8">Negotiation not found</div>;
  }

  const handleSubmitCounter = () => {
    if (!counterPrice) return;

    setIsSubmitting(true);
    const offer: NegotiationOffer = {
      id: `offer-${Date.now()}`,
      price: parseInt(counterPrice),
      startDate: negotiation.currentOffer.startDate,
      endDate: negotiation.currentOffer.endDate,
      paymentSchedule: negotiation.currentOffer.paymentSchedule,
      terms: counterTerms || negotiation.currentOffer.terms,
      timestamp: new Date(),
      from: currentUser?.role === 'buyer' ? 'buyer' : 'seller',
    };

    submitCounterOffer(negotiationId, offer);
    setCounterPrice('');
    setCounterTerms('');
    setIsSubmitting(false);
  };

  const isBuyer = currentUser?.role === 'buyer';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/dashboard/negotiations"
          className="text-sm text-primary hover:underline"
        >
          ← Back to Negotiations
        </Link>
        <h1 className="mt-2 text-3xl font-bold">Negotiation Details</h1>
        <p className="text-muted-foreground">{job.title}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className="capitalize">{negotiation.status}</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Current Round</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {negotiation.round} / {negotiation.maxRounds}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Current Offer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${negotiation.currentOffer.price.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Offer History */}
      <Card>
        <CardHeader>
          <CardTitle>Offer History</CardTitle>
          <CardDescription>All offers in this negotiation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {negotiation.offers.map((offer, idx) => (
            <div
              key={offer.id}
              className="flex items-start justify-between rounded-lg border p-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">Offer #{idx + 1}</span>
                  <Badge variant="outline" className="capitalize text-xs">
                    {offer.from}
                  </Badge>
                </div>
                <p className="text-sm">
                  <strong>${offer.price.toLocaleString()}</strong> -{' '}
                  {offer.paymentSchedule}
                </p>
                <p className="text-xs text-muted-foreground">{offer.terms}</p>
                <p className="text-xs text-muted-foreground">
                  {offer.timestamp.toLocaleString()}
                </p>
              </div>
              {idx === negotiation.offers.length - 1 && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => acceptOffer(negotiationId)}
                    disabled={!isBuyer || negotiation.status !== 'pending'}
                  >
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => rejectOffer(negotiationId)}
                    disabled={negotiation.status !== 'pending'}
                  >
                    Reject
                  </Button>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Counter Offer Form */}
      {negotiation.status === 'pending' && negotiation.round < negotiation.maxRounds && (
        <Card>
          <CardHeader>
            <CardTitle>Submit Counter Offer</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Your Price</label>
              <Input
                type="number"
                placeholder="Enter your counter offer price"
                value={counterPrice}
                onChange={(e) => setCounterPrice(e.target.value)}
                min="0"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Additional Terms</label>
              <Textarea
                placeholder="Optional: Add any additional terms or conditions"
                value={counterTerms}
                onChange={(e) => setCounterTerms(e.target.value)}
              />
            </div>
            <Button
              onClick={handleSubmitCounter}
              disabled={isSubmitting || !counterPrice}
              className="w-full"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Counter Offer'}
            </Button>
          </CardContent>
        </Card>
      )}

      {negotiation.status === 'accepted' && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="text-green-900">Deal Accepted!</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-800">
              The deal has been accepted. Please review the escrow details and
              approve the contract to proceed.
            </p>
            <Button className="mt-4 w-full">View Escrow Details</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
