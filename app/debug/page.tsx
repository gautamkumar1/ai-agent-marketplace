'use client';

import { useApp } from '@/lib/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function DebugPage() {
  const { currentUser, setCurrentUser, jobs, negotiations, wallets, notifications } = useApp();
  const { DEMO_USERS } = require('@/lib/dummy-data');

  return (
    <div className="space-y-6 p-4">
      <div>
        <h1 className="text-3xl font-bold">Debug Dashboard</h1>
        <p className="text-muted-foreground">Check application state and test login</p>
      </div>

      {/* Quick Login */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Login</CardTitle>
          <CardDescription>Instantly login to test accounts</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button onClick={() => setCurrentUser(DEMO_USERS.buyer)}>
            Login as Buyer
          </Button>
          <Button onClick={() => setCurrentUser(DEMO_USERS.seller)} variant="outline">
            Login as Seller
          </Button>
          <Button onClick={() => setCurrentUser(null)} variant="destructive">
            Logout
          </Button>
        </CardContent>
      </Card>

      {/* Current User */}
      <Card>
        <CardHeader>
          <CardTitle>Current User</CardTitle>
        </CardHeader>
        <CardContent>
          {currentUser ? (
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">ID:</span> {currentUser.id}</p>
              <p><span className="font-semibold">Email:</span> {currentUser.email}</p>
              <p><span className="font-semibold">Role:</span> {currentUser.role}</p>
              <p><span className="font-semibold">Wallet ID:</span> {currentUser.walletId}</p>
              <Link href="/dashboard">
                <Button size="sm" className="mt-2">Go to Dashboard</Button>
              </Link>
            </div>
          ) : (
            <p className="text-muted-foreground">No user logged in</p>
          )}
        </CardContent>
      </Card>

      {/* Data Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Jobs Loaded</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{jobs.length}</p>
            {jobs.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs">
                {jobs.slice(0, 3).map(j => (
                  <li key={j.id} className="truncate">{j.title}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Wallets Loaded</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{wallets.length}</p>
            {wallets.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs">
                {wallets.slice(0, 3).map(w => (
                  <li key={w.id}>{w.id}: ${w.balance.toLocaleString()}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Negotiations Loaded</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{negotiations.length}</p>
            {negotiations.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs">
                {negotiations.slice(0, 3).map(n => (
                  <li key={n.id}>Round {n.round}: ${n.currentOffer.price.toLocaleString()}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notifications Loaded</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{notifications.length}</p>
            {notifications.length > 0 && (
              <ul className="mt-3 space-y-1 text-xs">
                {notifications.slice(0, 3).map(n => (
                  <li key={n.id}>{n.type}: {n.title}</li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Navigation</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Link href="/login"><Button variant="outline" size="sm">Login Page</Button></Link>
          <Link href="/dashboard"><Button variant="outline" size="sm">Dashboard</Button></Link>
          <Link href="/dashboard/jobs"><Button variant="outline" size="sm">Jobs</Button></Link>
          <Link href="/dashboard/wallet"><Button variant="outline" size="sm">Wallet</Button></Link>
          <Link href="/dashboard/negotiations"><Button variant="outline" size="sm">Negotiations</Button></Link>
          <Link href="/dashboard/notifications"><Button variant="outline" size="sm">Notifications</Button></Link>
        </CardContent>
      </Card>
    </div>
  );
}
