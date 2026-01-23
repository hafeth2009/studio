'use client';

import {
  Activity,
  HardHat,
  Users,
  BadgeCheck,
  PackageX,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatsCard } from '@/components/app/dashboard/stats-card';
import { OverviewChart } from '@/components/app/dashboard/overview-chart';
import { recentActivities, statsCards } from '@/lib/data';
import { useLocale } from '@/hooks/use-locale';

const iconMap = {
  Users: Users,
  PackageX: PackageX,
  HardHat: HardHat,
  BadgeCheck: BadgeCheck,
};

export default function DashboardPage() {
  const { t } = useLocale();
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((card) => {
          const Icon = iconMap[card.icon as keyof typeof iconMap];
          return (
            <StatsCard
              key={card.title}
              title={t(`dashboard.stats.${card.title.toLowerCase().replace(/ /g, '_')}`)}
              value={card.value}
              change={card.change}
              icon={<Icon className="size-5 text-muted-foreground" />}
            />
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">{t('dashboard.overview.title')}</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <OverviewChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('dashboard.recent_activity.title')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-secondary">
                  <Activity className="size-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{t(`dashboard.recent_activity.${activity.key}`)}</p>
                  <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
