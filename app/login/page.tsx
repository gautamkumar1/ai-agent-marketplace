'use client';

import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import { DEMO_USERS } from '@/lib/dummy-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentUser } = useApp();
  const [selectedRole, setSelectedRole] = useState<'buyer' | 'seller' | null>(null);

  const handleDemoLogin = (role: 'buyer' | 'seller') => {
    const user = role === 'buyer' ? DEMO_USERS.buyer : DEMO_USERS.seller;
    setCurrentUser(user);
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-card p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to AgentMarket</CardTitle>
          <CardDescription>
            Login to your account to get started
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">Demo Accounts Available:</p>

            <Button
              onClick={() => handleDemoLogin('buyer')}
              className="w-full"
              size="lg"
            >
              Login as Buyer
            </Button>
            <div className="text-xs text-muted-foreground">
              Email: john@acmecorp.com
            </div>

            <Button
              onClick={() => handleDemoLogin('seller')}
              className="w-full"
              size="lg"
              variant="outline"
            >
              Login as Seller
            </Button>
            <div className="text-xs text-muted-foreground">
              Email: alice@techsolutions.com
            </div>
          </div>

          <div className="rounded-lg bg-muted p-3">
            <p className="text-xs">
              This is a demo application with dummy data. Use either account to explore all features.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
