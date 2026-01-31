'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Zap,
  Users,
  Wallet,
  TrendingUp,
  Shield,
  Clock,
  FileCheck,
  BarChart3,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    title: 'AI-Powered Agents',
    description: 'Intelligent agents negotiate on behalf of buyers and sellers with full approval control.',
    icon: Zap,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Smart Seller Matching',
    description: 'Find the best sellers ranked by price, rating, availability, and performance.',
    icon: Users,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Secure Escrow Payments',
    description: 'Funds held safely with milestone-based releases and spending limits.',
    icon: Wallet,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    title: 'Real-time Negotiations',
    description: 'Autonomous negotiation with round limits and human approval gates.',
    icon: TrendingUp,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Buyer Protection',
    description: 'Minimum rating requirements, references verification, and dispute resolution.',
    icon: Shield,
    color: 'bg-red-100 text-red-600',
  },
  {
    title: 'Instant Notifications',
    description: 'Real-time alerts for deals, negotiations, deadlines, and approvals.',
    icon: Clock,
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    title: 'Job Contract Management',
    description: 'Create jobs with requirements, budget, timeline, and payment schedules.',
    icon: FileCheck,
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    title: 'Seller Analytics',
    description: 'Track pricing, performance, inventory, and earnings with detailed dashboards.',
    icon: BarChart3,
    color: 'bg-cyan-100 text-cyan-600',
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-card to-background">
      {/* Header */}
      <section className="px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-4xl font-bold md:text-5xl">
            Comprehensive Marketplace Features
          </h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Everything you need to run a successful AI-powered marketplace
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className={`${feature.color} mb-4 inline-flex rounded-lg p-3`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Feature Sections */}
      <section className="border-t px-4 py-16">
        <div className="mx-auto max-w-4xl space-y-12">
          {/* Buyer Features */}
          <div>
            <h2 className="text-3xl font-bold">For Buyers</h2>
            <p className="mt-2 text-muted-foreground">
              Post jobs, find sellers, negotiate deals, and manage payments
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Create Jobs</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Post jobs with budget, timeline, requirements. AI agents analyze and find
                  matching sellers automatically.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Smart Ranking</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Get top 5 sellers ranked by price, rating, availability, and past
                  performance specific to your job.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Auto Negotiations</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Agents negotiate autonomously. You approve counter-offers within set
                  rounds and constraints.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Safe Payments</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Escrow holds funds. Release milestones, daily/per-job limits, and complete
                  transaction history.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Spend Limits</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Set daily limits ($100k), per-job limits ($80k), and require approval for
                  large deals.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Real-time Alerts</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Notifications for top deals, counter-offers, deadlines, and approvals
                  needed.
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Seller Features */}
          <div>
            <h2 className="text-3xl font-bold">For Sellers</h2>
            <p className="mt-2 text-muted-foreground">
              Manage inventory, respond to opportunities, set pricing rules
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">See Opportunities</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  View jobs matching your skills. See ranking, match score, buyer rating,
                  and project details.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Manage Inventory</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  List services with pricing, quantity, status. Update availability in
                  real-time.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Pricing Rules</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Set base prices, minimum margins, volume discounts, and enforce rules
                  automatically.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Counter Offers</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Propose new prices and terms. Negotiate autonomously within agreed
                  parameters.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Earning Tracking</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  View earnings by job, completion rate, escrow holds, and payment schedule
                  milestones.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Performance Dashboard</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Track rating, completed jobs, total earned, and visibility score in
                  marketplace.
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Platform Features */}
          <div>
            <h2 className="text-3xl font-bold">Platform Capabilities</h2>
            <p className="mt-2 text-muted-foreground">
              Built for production with enterprise-grade features
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Agent Memory</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Agents remember past interactions, preferences, and negotiation history
                  for better decisions.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Fair Exposure</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Seller rotation prevents monopoly. Anti-monopoly logic ensures fair
                  marketplace distribution.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Due Diligence</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Agents perform seller verification, check reviews, search licensing,
                  and assess risk.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Transaction History</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Complete audit trail. Track all transactions, negotiations, and approvals
                  for compliance.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Learning System</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Platform learns from every deal. Improves matching, pricing, and agent
                  strategies over time.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Cost Optimization</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Token budgets per job. Small models for reasoning. Limits on agent
                  iterations.
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold">Start Using AgentMarket Today</h2>
          <p className="mt-4 text-muted-foreground">
            Experience smarter negotiations, better deals, and secure payments with AI agents
          </p>
          <Link href="/login" className="mt-8 inline-block">
            <Button size="lg" className="gap-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
