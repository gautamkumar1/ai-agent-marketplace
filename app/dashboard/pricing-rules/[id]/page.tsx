'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useApp } from '@/lib/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { PricingRule } from '@/lib/types';

export default function EditPricingRulePage() {
  const { currentUser, pricingRules, updatePricingRule, deletePricingRule } = useApp();
  const router = useRouter();
  const params = useParams();
  const ruleId = params.id as string;

  const [loading, setLoading] = useState(false);
  const [rule, setRule] = useState<PricingRule | null>(null);
  const [formData, setFormData] = useState({
    category: '',
    basePrice: '',
    minimumMargin: '20',
    discountThreshold: '',
    volumeDiscount: '5',
  });

  useEffect(() => {
    const foundRule = pricingRules.find((r) => r.id === ruleId);
    if (foundRule) {
      setRule(foundRule);
      setFormData({
        category: foundRule.category,
        basePrice: foundRule.basePrice.toString(),
        minimumMargin: (foundRule.minimumMargin * 100).toString(),
        discountThreshold: foundRule.discountThreshold.toString(),
        volumeDiscount: (foundRule.volumeDiscount * 100).toString(),
      });
    }
  }, [ruleId, pricingRules]);

  if (!currentUser || currentUser.role !== 'seller' || !rule) {
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.category || !formData.basePrice || !formData.discountThreshold) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);

    const updatedRule: PricingRule = {
      ...rule,
      category: formData.category,
      basePrice: parseFloat(formData.basePrice),
      minimumMargin: parseFloat(formData.minimumMargin) / 100,
      discountThreshold: parseFloat(formData.discountThreshold),
      volumeDiscount: parseFloat(formData.volumeDiscount) / 100,
    };

    updatePricingRule(updatedRule);
    setLoading(false);
    router.push('/dashboard/inventory');
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this pricing rule?')) {
      deletePricingRule(rule.id);
      router.push('/dashboard/inventory');
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Pricing Rule</h1>
        <p className="text-muted-foreground">Update your pricing configuration</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pricing Rule Details</CardTitle>
          <CardDescription>Update pricing and discount rules</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Service Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
              >
                <option value="">Select category</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Consulting">Consulting</option>
                <option value="Support">Support</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">Base Price ($)</label>
              <Input
                name="basePrice"
                type="number"
                value={formData.basePrice}
                onChange={handleChange}
                placeholder="e.g., 5000"
                step="100"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Minimum Margin (%)</label>
                <Input
                  name="minimumMargin"
                  type="number"
                  value={formData.minimumMargin}
                  onChange={handleChange}
                  placeholder="e.g., 20"
                  step="1"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium">Discount Threshold ($)</label>
                <Input
                  name="discountThreshold"
                  type="number"
                  value={formData.discountThreshold}
                  onChange={handleChange}
                  placeholder="e.g., 10000"
                  step="100"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Volume Discount (%)</label>
              <Input
                name="volumeDiscount"
                type="number"
                value={formData.volumeDiscount}
                onChange={handleChange}
                placeholder="e.g., 5"
                step="1"
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
              >
                Delete
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/dashboard/inventory')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
