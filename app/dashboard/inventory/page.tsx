'use client';

import { useApp } from '@/lib/context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Package, Plus } from 'lucide-react';
import Link from 'next/link';
import { INVENTORY_ITEMS, PRICING_RULES } from '@/lib/dummy-data';

export default function InventoryPage() {
  const { currentUser } = useApp();

  if (!currentUser || currentUser.role !== 'seller') return null;

  const inventory = INVENTORY_ITEMS.filter((i) => i.sellerId === currentUser.id);
  const pricingRules = PRICING_RULES.filter((p) => p.sellerId === currentUser.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Inventory & Pricing</h1>
          <p className="text-muted-foreground">
            Manage your services and pricing rules
          </p>
        </div>
        <Link href="/dashboard/inventory/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> Add Item
          </Button>
        </Link>
      </div>

      {/* Inventory Items */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Your Services & Inventory</h2>
        {inventory.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Package className="mb-2 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">No items yet</p>
              <Link href="/dashboard/inventory/new" className="mt-4">
                <Button>Add Your First Item</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {inventory.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base">{item.name}</CardTitle>
                      <CardDescription>{item.category}</CardDescription>
                    </div>
                    <Badge className="capitalize">{item.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Base Price</p>
                      <p className="font-semibold">
                        ${item.basePrice.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Quantity</p>
                      <p className="font-semibold">{item.quantity}</p>
                    </div>
                  </div>

                  <Link href={`/dashboard/inventory/${item.id}`}>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      Edit
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Pricing Rules */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Pricing Rules</h2>
          <Link href="/dashboard/pricing-rules/new">
            <Button className="gap-2 bg-transparent" variant="outline" size="sm">
              <Plus className="h-4 w-4" /> Add Rule
            </Button>
          </Link>
        </div>
        {pricingRules.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground">No pricing rules configured</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {pricingRules.map((rule) => (
              <Card key={rule.id}>
                <CardHeader>
                  <CardTitle className="text-base">{rule.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-muted-foreground">Base Price</p>
                      <p className="font-semibold">
                        ${rule.basePrice.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Min. Margin</p>
                      <p className="font-semibold">
                        {(rule.minimumMargin * 100).toFixed(0)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Discount Threshold</p>
                      <p className="font-semibold">
                        ${rule.discountThreshold.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Volume Discount</p>
                      <p className="font-semibold">
                        {(rule.volumeDiscount * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>
                  <Link href={`/dashboard/pricing-rules/${rule.id}`}>
                    <Button className="mt-3 w-full bg-transparent" variant="outline" size="sm">
                      Edit Rule
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
