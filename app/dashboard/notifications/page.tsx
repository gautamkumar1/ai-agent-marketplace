'use client';

import { useApp } from '@/lib/context';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, AlertCircle, MessageCircle, TrendingUp, Zap } from 'lucide-react';
import Link from 'next/link';

export default function NotificationsPage() {
  const { notifications, markNotificationAsRead, currentUser } = useApp();

  if (!currentUser) return null;

  const userNotifications = notifications
    .filter((n) => n.userId === currentUser.id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const getIcon = (type: string) => {
    switch (type) {
      case 'deal':
        return <TrendingUp className="h-5 w-5 text-blue-600" />;
      case 'negotiation':
        return <Zap className="h-5 w-5 text-amber-600" />;
      case 'deadline':
        return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'approval':
        return <Bell className="h-5 w-5 text-purple-600" />;
      case 'message':
        return <MessageCircle className="h-5 w-5 text-green-600" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getBadgeVariant = (type: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (type) {
      case 'deal':
        return 'default';
      case 'negotiation':
        return 'secondary';
      case 'deadline':
        return 'destructive';
      case 'approval':
        return 'outline';
      case 'message':
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notifications</h1>
        <p className="text-muted-foreground">
          Stay updated on deals, negotiations, and activity
        </p>
      </div>

      <div className="space-y-3">
        {userNotifications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bell className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">No notifications yet</p>
            </CardContent>
          </Card>
        ) : (
          userNotifications.map((notif) => (
            <Card
              key={notif.id}
              className={`cursor-pointer transition-colors hover:bg-muted/50 ${
                !notif.read ? 'border-primary bg-primary/5' : ''
              }`}
              onClick={() => markNotificationAsRead(notif.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1">{getIcon(notif.type)}</div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold">{notif.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {notif.message}
                        </p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {notif.createdAt.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant={getBadgeVariant(notif.type)} className="capitalize">
                          {notif.type}
                        </Badge>
                        {!notif.read && (
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </div>
                    </div>

                    {notif.actionUrl && (
                      <Link href={notif.actionUrl} className="mt-3 inline-block">
                        <Button size="sm" variant="outline">
                          View →
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
