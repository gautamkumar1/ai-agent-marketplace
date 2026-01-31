'use client';

import Link from 'next/link';
import { useApp } from '@/lib/context';
import { Bell, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function Header() {
  const { currentUser, setCurrentUser, unreadNotifications } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="rounded-lg bg-primary px-3 py-1 font-bold text-primary-foreground">
              AgentMarket
            </div>
          </Link>

          {currentUser && (
            <nav className="hidden gap-1 md:flex">
              <Link
                href="/dashboard"
                className="px-3 py-2 text-sm font-medium hover:text-primary"
              >
                Dashboard
              </Link>
              {currentUser.role === 'buyer' && (
                <>
                  <Link
                    href="/dashboard/jobs"
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                  >
                    My Jobs
                  </Link>
                  <Link
                    href="/dashboard/negotiations"
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                  >
                    Negotiations
                  </Link>
                  <Link
                    href="/dashboard/wallet"
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                  >
                    Wallet
                  </Link>
                </>
              )}
              {currentUser.role === 'seller' && (
                <>
                  <Link
                    href="/dashboard/opportunities"
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                  >
                    Opportunities
                  </Link>
                  <Link
                    href="/dashboard/inventory"
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                  >
                    Inventory
                  </Link>
                  <Link
                    href="/dashboard/wallet"
                    className="px-3 py-2 text-sm font-medium hover:text-primary"
                  >
                    Wallet
                  </Link>
                </>
              )}
            </nav>
          )}
        </div>

        {currentUser && (
          <div className="flex items-center gap-4">
            <Link href="/dashboard/notifications" className="relative">
              <Bell className="h-5 w-5" />
              {unreadNotifications.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
                  {unreadNotifications.length}
                </span>
              )}
            </Link>

            <div className="hidden md:block text-sm">
              <div className="font-medium">{currentUser.email}</div>
              <div className="text-xs text-muted-foreground capitalize">
                {currentUser.role}
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        )}

        {!currentUser && (
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
