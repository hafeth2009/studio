'use client';

import {
  Cog,
  Camera,
  Video,
  LoaderCircle,
  Users,
  Briefcase,
  Bell,
  FileWarning,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import {
  type CompanyProfile,
} from '@/app/company-information/page';
import {
  useDoc,
  useFirestore,
  useMemoFirebase,
  useCollection,
} from '@/firebase';
import { collection, doc, query, where } from 'firebase/firestore';
import { ExpiryAlerts } from '@/components/app/dashboard/expiry-alerts';
import { Button } from '@/components/ui/button';
import { StatsCard } from '@/components/app/dashboard/stats-card';
import { OverviewChart } from '@/components/app/dashboard/overview-chart';

function DashboardStats() {
    const { t } = useLocale();
    const firestore = useFirestore();

    const { data: employees } = useCollection(useMemoFirebase(() => firestore ? collection(firestore, 'employees') : null, [firestore]));
    const { data: projects } = useCollection(useMemoFirebase(() => firestore ? collection(firestore, 'projects') : null, [firestore]));
    const { data: alerts } = useCollection(useMemoFirebase(() => firestore ? collection(firestore, 'alerts') : null, [firestore]));
    const { data: ncr } = useCollection(useMemoFirebase(() => firestore ? query(collection(firestore, 'nonConformanceReports'), where('status', '==', 'Open')) : null, [firestore]));

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
                title={t('dashboard.stats.total_employees')}
                value={employees?.length ?? '...'}
                description={t('dashboard.stats.employees_description')}
                icon={<Users className="text-muted-foreground" />}
            />
            <StatsCard
                title={t('dashboard.stats.total_projects')}
                value={projects?.length ?? '...'}
                description={t('dashboard.stats.projects_description')}
                icon={<Briefcase className="text-muted-foreground" />}
            />
            <StatsCard
                title={t('dashboard.stats.active_alerts')}
                value={alerts?.length ?? '...'}
                description={t('dashboard.stats.alerts_description')}
                icon={<Bell className="text-muted-foreground" />}
            />
            <StatsCard
                title={t('dashboard.stats.open_ncr')}
                value={ncr?.length ?? '...'}
                description={t('dashboard.stats.ncr_description')}
                icon={<FileWarning className="text-muted-foreground" />}
            />
        </div>
    );
}

function RecentActivity() {
    const { t } = useLocale();
    return (
        <Card>
            <CardHeader>
                <CardTitle>{t('dashboard.recent_activity.title')}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center h-full">
                    <h2 className="text-xl font-semibold">{t('coming_soon.title')}</h2>
                    <p className="max-w-md text-muted-foreground">{t('coming_soon.description')}</p>
                </div>
            </CardContent>
        </Card>
    );
}


export default function DashboardPage() {
  const { t } = useLocale();
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-headline text-2xl font-semibold text-primary">
            {t('dashboard.main_screen_title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9"><Cog className="h-5 w-5"/></Button>
          <Button variant="outline" size="icon" className="h-9 w-9"><Camera className="h-5 w-5"/></Button>
          <Button variant="outline" size="icon" className="h-9 w-9"><Video className="h-5 w-5"/></Button>
        </div>
      </div>
      
      <DashboardStats />
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>{t('dashboard.overview.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <OverviewChart />
          </CardContent>
        </Card>
        <div className="lg:col-span-2">
            <RecentActivity />
        </div>
      </div>

      <ExpiryAlerts />

    </div>
  );
}
