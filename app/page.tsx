'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/lib/context';
import { useRouter } from 'next/navigation';
import { Zap, TrendingUp, Wallet, Users, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { currentUser } = useApp();
  const router = useRouter();

  if (currentUser) {
    router.push('/dashboard');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card to-background">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-4xl font-bold md:text-6xl">
            AI-Powered Marketplace
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Where buyers and sellers negotiate deals with intelligent agents.
            <br />
            Smarter agreements. Better prices. Faster deals.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/login">
              <Button size="lg" className="gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-balance text-center text-3xl font-bold">
            Powerful Features for Modern Marketplaces
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <Zap className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>AI Agents</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Intelligent agents negotiate on behalf of buyers and sellers,
                  ensuring fair deals and optimal outcomes.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <TrendingUp className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Smart Matching</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Our algorithm ranks sellers by price, rating, availability,
                  and past performance for every job.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Wallet className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Secure Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Escrow-based payments with spending limits, daily caps, and
                  transparent transaction history.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="mb-2 h-8 w-8 text-primary" />
                <CardTitle>Real-time Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Instant notifications for deals, negotiations, deadlines, and
                  approvals. Stay always informed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-balance text-center text-3xl font-bold">
            How It Works
          </h2>

          <div className="mt-12 space-y-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-5xl font-bold text-primary">1</div>
                <h3 className="mt-2 text-2xl font-bold">Post Your Job</h3>
                <p className="mt-2 text-muted-foreground">
                  Create a job with budget, requirements, and timeline. Your AI
                  agent analyzes it and finds matching sellers.
                </p>
              </div>
              <Card className="bg-muted">
                <CardContent className="p-6">
                  <p className="text-sm font-mono">
                    Budget: $50,000<br />
                    Duration: 3 months<br />
                    Requirement: CRM system
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 md:items-center md:grid-flow-dense">
              <Card className="bg-muted md:order-first">
                <CardContent className="p-6">
                  <p className="text-sm font-mono">
                    Round 1: $50,000<br />
                    Round 2: $48,500<br />
                    Round 3: $47,500 ✓
                  </p>
                </CardContent>
              </Card>
              <div>
                <div className="text-5xl font-bold text-primary">2</div>
                <h3 className="mt-2 text-2xl font-bold">Agents Negotiate</h3>
                <p className="mt-2 text-muted-foreground">
                  Buyer and seller agents negotiate autonomously within set
                  limits. You approve the final deal.
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-5xl font-bold text-primary">3</div>
                <h3 className="mt-2 text-2xl font-bold">Secure Payment</h3>
                <p className="mt-2 text-muted-foreground">
                  Funds are held in escrow. Released at milestones with
                  transparent tracking and safety limits.
                </p>
              </div>
              <Card className="bg-muted">
                <CardContent className="p-6">
                  <p className="text-sm font-mono">
                    30% upfront (escrow)<br />
                    40% mid-milestone<br />
                    30% on completion
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold">Ready to Start Trading?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the AI Agent Marketplace and experience smarter negotiations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/login">
              <Button size="lg" className="gap-2">
                Sign Up Now <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-8 text-center text-sm text-muted-foreground">
        <p>AgentMarket © 2026. AI-powered negotiations for everyone.</p>
      </footer>
    </div>
  );
}
