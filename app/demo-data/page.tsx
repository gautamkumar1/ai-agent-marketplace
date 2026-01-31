'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DEMO_USERS,
  BUYER_PROFILES,
  SELLER_PROFILES,
  BUYER_JOBS,
  NEGOTIATIONS,
  WALLETS,
  TRANSACTIONS,
  NOTIFICATIONS,
  INVENTORY_ITEMS,
  PRICING_RULES,
  AGENTS,
} from '@/lib/dummy-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function DemoDataPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Demo Data Viewer</h1>
          <p className="text-muted-foreground">
            Complete dump of all dummy data loaded in the application
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" className="gap-2 bg-transparent">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="profiles">Profiles</TabsTrigger>
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
          <TabsTrigger value="negotiations">Negotiations</TabsTrigger>
          <TabsTrigger value="wallets">Wallets</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
          <TabsTrigger value="agents">Agents</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-3">
          <Card>
            <CardHeader>
              <CardTitle>Demo Users</CardTitle>
              <CardDescription>Pre-configured login accounts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(DEMO_USERS).map(([key, user]) => (
                <div key={key} className="rounded-lg border p-3">
                  <div className="font-mono text-sm">
                    <p>
                      <strong>Email:</strong> {user.email}
                    </p>
                    <p>
                      <strong>Role:</strong> <Badge>{user.role}</Badge>
                    </p>
                    <p>
                      <strong>ID:</strong> {user.id}
                    </p>
                    <p>
                      <strong>Country:</strong> {user.country}
                    </p>
                    <p>
                      <strong>Currency:</strong> {user.currency}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profiles" className="space-y-3">
          <Card>
            <CardHeader>
              <CardTitle>Buyer Profiles</CardTitle>
            </CardHeader>
            <CardContent>
              {Object.entries(BUYER_PROFILES).map(([key, profile]) => (
                <div key={key} className="rounded-lg border p-3">
                  <div className="font-mono text-sm">
                    <p>
                      <strong>Company:</strong> {profile.companyName}
                    </p>
                    <p>
                      <strong>Rating:</strong> {profile.rating} ⭐
                    </p>
                    <p>
                      <strong>Completed Jobs:</strong> {profile.completedJobs}
                    </p>
                    <p>
                      <strong>Total Spent:</strong> ${profile.totalSpent.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Seller Profiles</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2">
              {Object.entries(SELLER_PROFILES).map(([key, profile]) => (
                <div key={key} className="rounded-lg border p-3">
                  <div className="font-mono text-xs">
                    <p className="font-bold">{profile.companyName}</p>
                    <p>
                      <strong>Rating:</strong> {profile.rating} ⭐
                    </p>
                    <p>
                      <strong>Jobs:</strong> {profile.completedJobs}
                    </p>
                    <p>
                      <strong>Earned:</strong> ${profile.totalEarned.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobs" className="space-y-3">
          {BUYER_JOBS.map((job) => (
            <Card key={job.id}>
              <CardHeader>
                <CardTitle>{job.title}</CardTitle>
                <CardDescription>{job.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 font-mono text-sm">
                <p>
                  <strong>Budget:</strong> ${job.budget.toLocaleString()} {job.currency}
                </p>
                <p>
                  <strong>Status:</strong> <Badge>{job.status}</Badge>
                </p>
                <p>
                  <strong>Timeline:</strong> {job.startDate.toDateString()} to{' '}
                  {job.endDate.toDateString()}
                </p>
                <p>
                  <strong>Top Sellers:</strong> {job.topSellers.length}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="negotiations" className="space-y-3">
          {NEGOTIATIONS.map((neg) => (
            <Card key={neg.id}>
              <CardHeader>
                <CardTitle>Negotiation #{neg.id}</CardTitle>
                <CardDescription>
                  Round {neg.round} / {neg.maxRounds}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 font-mono text-sm">
                <p>
                  <strong>Status:</strong> <Badge>{neg.status}</Badge>
                </p>
                <p>
                  <strong>Current Offer:</strong> ${neg.currentOffer.price.toLocaleString()}
                </p>
                <p>
                  <strong>Total Offers:</strong> {neg.offers.length}
                </p>
                <p>
                  <strong>Terms:</strong> {neg.currentOffer.paymentSchedule}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="wallets" className="space-y-3">
          {WALLETS.map((wallet) => (
            <Card key={wallet.id}>
              <CardHeader>
                <CardTitle>{wallet.id}</CardTitle>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <p>
                  <strong>Balance:</strong> ${wallet.balance.toLocaleString()}
                </p>
                <p>
                  <strong>Escrow:</strong> ${wallet.escrowBalance.toLocaleString()}
                </p>
                <p>
                  <strong>Daily Spent:</strong> ${wallet.dailySpent.toLocaleString()} /{' '}
                  ${wallet.dailyLimit.toLocaleString()}
                </p>
                <p>
                  <strong>Per-Job Limit:</strong> ${wallet.perJobLimit.toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="transactions" className="space-y-3">
          {TRANSACTIONS.map((tx) => (
            <Card key={tx.id}>
              <CardHeader>
                <CardTitle className="text-base">{tx.description}</CardTitle>
                <CardDescription>
                  <Badge variant="outline">{tx.type.replace('_', ' ')}</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <p>
                  <strong>Amount:</strong> ${tx.amount.toLocaleString()}
                </p>
                <p>
                  <strong>Balance:</strong> ${tx.balance.toLocaleString()}
                </p>
                <p>
                  <strong>Date:</strong> {tx.timestamp.toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="notifications" className="space-y-3">
          {NOTIFICATIONS.map((notif) => (
            <Card key={notif.id}>
              <CardHeader>
                <CardTitle className="text-base">{notif.title}</CardTitle>
                <CardDescription>
                  <Badge variant={notif.read ? 'outline' : 'default'}>
                    {notif.read ? 'Read' : 'Unread'}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <p>
                  <strong>Type:</strong> {notif.type}
                </p>
                <p>
                  <strong>Message:</strong> {notif.message}
                </p>
                <p>
                  <strong>Date:</strong> {notif.createdAt.toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="inventory" className="space-y-3">
          {INVENTORY_ITEMS.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle className="text-base">{item.name}</CardTitle>
                <CardDescription>{item.category}</CardDescription>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <p>
                  <strong>Price:</strong> ${item.basePrice.toLocaleString()}
                </p>
                <p>
                  <strong>Quantity:</strong> {item.quantity}
                </p>
                <p>
                  <strong>Status:</strong> <Badge>{item.status}</Badge>
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pricing" className="space-y-3">
          {PRICING_RULES.map((rule) => (
            <Card key={rule.id}>
              <CardHeader>
                <CardTitle className="text-base">{rule.category}</CardTitle>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <p>
                  <strong>Base Price:</strong> ${rule.basePrice.toLocaleString()}
                </p>
                <p>
                  <strong>Min Margin:</strong> {(rule.minimumMargin * 100).toFixed(0)}%
                </p>
                <p>
                  <strong>Volume Discount:</strong> {(rule.volumeDiscount * 100).toFixed(0)}%
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="agents" className="space-y-3">
          {AGENTS.map((agent) => (
            <Card key={agent.id}>
              <CardHeader>
                <CardTitle className="text-base">{agent.id}</CardTitle>
              </CardHeader>
              <CardContent className="font-mono text-sm">
                <p>
                  <strong>Role:</strong> <Badge>{agent.role}</Badge>
                </p>
                <p>
                  <strong>Status:</strong> <Badge variant="outline">{agent.status}</Badge>
                </p>
                <p>
                  <strong>Permissions:</strong> {agent.permissions.join(', ')}
                </p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
