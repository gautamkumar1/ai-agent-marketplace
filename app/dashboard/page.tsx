'use client';

import { useApp } from '@/lib/context';
import { BuyerDashboard } from '@/components/buyer-dashboard';
import { SellerDashboard } from '@/components/seller-dashboard';

export default function DashboardPage() {
  const { currentUser } = useApp();

  if (!currentUser) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Welcome, {currentUser.email}</h1>
        <p className="text-muted-foreground">
          {currentUser.role === 'buyer'
            ? 'Find the best sellers for your projects'
            : 'Grow your business by winning deals'}
        </p>
      </div>

      {currentUser.role === 'buyer' && <BuyerDashboard />}
      {currentUser.role === 'seller' && <SellerDashboard />}
    </div>
  );
}
