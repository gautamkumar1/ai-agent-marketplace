'use client';

import React from "react"

import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import type { BuyerJob } from '@/lib/types';

export default function CreateJobPage() {
  const router = useRouter();
  const { createJob, currentUser } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: 50000,
    skills: '',
    timeline: '30',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || currentUser.role !== 'buyer') return;

    setLoading(true);
    const now = new Date();
    const timelineMs = parseInt(formData.timeline) * 24 * 60 * 60 * 1000;

    const newJob: BuyerJob = {
      id: `job-${Date.now()}`,
      buyerId: currentUser.id,
      title: formData.title,
      description: formData.description,
      budget: parseFloat(formData.budget as unknown as string),
      currency: 'USD',
      startDate: now,
      endDate: new Date(now.getTime() + timelineMs),
      deadline: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      minRating: 4.0,
      minCompletedJobs: 5,
      licenseRequired: false,
      referencesRequired: false,
      paymentSchedule: '50/50',
      status: 'open',
      topSellers: [],
      createdAt: now,
    };

    createJob(newJob);
    setLoading(false);
    router.push('/dashboard/jobs');
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create New Job</CardTitle>
          <CardDescription>
            Post a new job to find sellers for your project
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title</Label>
              <Input
                id="title"
                placeholder="e.g., Build a React Dashboard"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <textarea
                id="description"
                placeholder="Describe your project in detail..."
                required
                rows={5}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget (USD)</Label>
                <Input
                  id="budget"
                  type="number"
                  min="5000"
                  max="500000"
                  step="1000"
                  required
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      budget: parseFloat(e.target.value),
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeline">Timeline (days)</Label>
                <Input
                  id="timeline"
                  type="number"
                  min="7"
                  max="180"
                  step="1"
                  required
                  value={formData.timeline}
                  onChange={(e) =>
                    setFormData({ ...formData, timeline: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Required Skills (comma separated)</Label>
              <Input
                id="skills"
                placeholder="e.g., React, TypeScript, PostgreSQL"
                required
                value={formData.skills}
                onChange={(e) =>
                  setFormData({ ...formData, skills: e.target.value })
                }
              />
            </div>

            <div className="flex gap-3">
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating...' : 'Create Job'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push('/dashboard/jobs')}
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
