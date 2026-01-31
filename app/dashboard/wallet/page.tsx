'use client';

import { useApp } from '@/lib/context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

export default function WalletPage() {
  const { currentUser, wallets, transactions, updateWallet } = useApp();
  const [depositAmount, setDepositAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!currentUser) return null;

  const wallet = wallets.find((w) => w.id === currentUser.walletId);
  if (!wallet) return null;

  const userTransactions = transactions.filter(
    (t) => t.walletId === wallet.id
  ).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  const handleDeposit = () => {
    if (!depositAmount || parseInt(depositAmount) <= 0) return;

    setIsProcessing(true);
    const amount = parseInt(depositAmount);
    
    const updatedWallet = {
      ...wallet,
      balance: wallet.balance + amount,
    };
    
    updateWallet(updatedWallet);
    setDepositAmount('');
    setIsProcessing(false);
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '↓';
      case 'withdrawal':
        return '↑';
      case 'escrow_hold':
        return '⊘';
      case 'escrow_release':
        return '✓';
      default:
        return '•';
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'escrow_release':
        return 'text-green-600';
      case 'withdrawal':
      case 'escrow_hold':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Wallet & Payments</h1>
        <p className="text-muted-foreground">Manage your funds and view transaction history</p>
      </div>

      {/* Wallet Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Available Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${wallet.balance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">{currentUser.currency}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Escrow Hold</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${wallet.escrowBalance.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">In active deals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Daily Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              ${wallet.dailySpent.toLocaleString()} / $
              {wallet.dailyLimit.toLocaleString()}
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary"
                style={{
                  width: `${(wallet.dailySpent / wallet.dailyLimit) * 100}%`,
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Limits */}
      <Card>
        <CardHeader>
          <CardTitle>Spending Limits</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Daily Limit</p>
            <p className="text-lg font-semibold">
              ${wallet.dailyLimit.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Per-Job Limit</p>
            <p className="text-lg font-semibold">
              ${wallet.perJobLimit.toLocaleString()}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="deposit" className="space-y-4">
        <TabsList>
          <TabsTrigger value="deposit">Add Funds</TabsTrigger>
          <TabsTrigger value="transactions">Transaction History</TabsTrigger>
          <TabsTrigger value="escrow">Escrow Holds</TabsTrigger>
        </TabsList>

        <TabsContent value="deposit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add Funds to Wallet</CardTitle>
              <CardDescription>
                Deposit funds to use for jobs and payments
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Amount</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    min="100"
                    step="100"
                  />
                  <span className="flex items-center text-sm font-medium">
                    {currentUser.currency}
                  </span>
                </div>
              </div>
              <Button
                onClick={handleDeposit}
                disabled={isProcessing || !depositAmount}
                className="w-full"
              >
                {isProcessing ? 'Processing...' : 'Add Funds'}
              </Button>
              <p className="text-xs text-muted-foreground">
                Funds will be available immediately after processing.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-3">
          <div className="rounded-lg border">
            <div className="grid grid-cols-12 gap-4 border-b bg-muted p-4 text-sm font-semibold">
              <div className="col-span-2">Date</div>
              <div className="col-span-3">Description</div>
              <div className="col-span-2">Type</div>
              <div className="col-span-2 text-right">Amount</div>
              <div className="col-span-3 text-right">Balance</div>
            </div>

            {userTransactions.length === 0 ? (
              <div className="p-4 text-center text-sm text-muted-foreground">
                No transactions yet
              </div>
            ) : (
              userTransactions.map((tx) => (
                <div key={tx.id} className="grid grid-cols-12 gap-4 border-b p-4 text-sm hover:bg-muted/30">
                  <div className="col-span-2">
                    {tx.timestamp.toLocaleDateString()}
                  </div>
                  <div className="col-span-3">{tx.description}</div>
                  <div className="col-span-2">
                    <Badge variant="outline" className="capitalize">
                      {tx.type.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className={`col-span-2 text-right font-semibold ${getTransactionColor(tx.type)}`}>
                    {tx.type === 'withdrawal' || tx.type === 'escrow_hold' ? '-' : '+'}
                    ${tx.amount.toLocaleString()}
                  </div>
                  <div className="col-span-3 text-right">
                    ${tx.balance.toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="escrow" className="space-y-3">
          <Card>
            <CardHeader>
              <CardTitle>Active Escrow Holds</CardTitle>
              <CardDescription>
                Funds held in escrow for active jobs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {userTransactions
                  .filter((t) => t.type === 'escrow_hold')
                  .map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div>
                        <p className="font-medium">{tx.description}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          ${tx.amount.toLocaleString()}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          Held
                        </Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
