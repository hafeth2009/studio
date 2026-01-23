'use client';

import {
  Bell,
  Building,
  Cog,
  FileText,
  GanttChartSquare,
  Wrench,
  Search,
  LoaderCircle,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  expiredResidences,
  expiredPassports,
  expiredDrivingLicenses,
} from '@/lib/data';
import { useLocale } from '@/hooks/use-locale';
import { useAdmin } from '@/hooks/use-admin';
import { CompanyProfileDialog, type CompanyProfile } from '@/components/app/dashboard/company-profile-dialog';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { TutorialVideoPlayer } from '@/components/app/dashboard/tutorial-video-player';

export default function DashboardPage() {
  const { t } = useLocale();
  const { isAdmin } = useAdmin();
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile, isLoading } = useDoc<CompanyProfile>(profileDocRef);

  return (
    <div className="flex flex-col gap-4">
      {/* Sub-header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-card p-2">
        <h1 className="font-headline text-lg font-semibold text-foreground">
          {t('dashboard.main_screen_title')}
        </h1>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <CompanyProfileDialog>
              <Button variant="ghost" size="icon" title={t('dashboard.company_profile.edit_button_tooltip')}>
                <Cog className="size-5" />
              </Button>
            </CompanyProfileDialog>
          )}
          <Button variant="ghost" size="icon">
            <GanttChartSquare className="size-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Wrench className="size-5" />
          </Button>
        </div>
        <div className="relative flex-1 min-w-[200px] sm:min-w-[300px]">
          <label htmlFor="measurement-search" className="sr-only">
            {t('dashboard.search_placeholder')}
          </label>
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:right-2.5 rtl:left-auto" />
          <Input
            id="measurement-search"
            placeholder={t('dashboard.search_placeholder')}
            className="w-full ps-8 rtl:pe-8"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-4">
        {/* Company Info */}
        <Card>
          <CardContent className="grid gap-4 p-4 md:grid-cols-3">
            {isLoading ? (
              <div className="md:col-span-3 flex justify-center items-center p-8">
                <LoaderCircle className="animate-spin" />
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <Building className="size-8 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {t('dashboard.company_info.company_name')}
                    </p>
                    <p className="font-semibold">{profile?.companyName || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FileText className="size-8 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {t('dashboard.company_info.cr_number')}
                    </p>
                    <p className="font-semibold">{profile?.crNumber || '-'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FileText className="size-8 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {t('dashboard.company_info.contractor_number')}
                    </p>
                    <p className="font-semibold">{profile?.contractorNumber || '-'}</p>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Info Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3">
              <CardTitle className="text-sm font-medium">
                {t('dashboard.program_info.program_date')}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <div className="text-xl font-bold">-</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3">
              <CardTitle className="text-sm font-medium">
                {t('dashboard.program_info.program_number')}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <div className="text-xl font-bold">-</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3">
              <CardTitle className="text-sm font-medium">
                {t('dashboard.program_info.planned_cost')}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <div className="text-xl font-bold">-</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-3">
              <CardTitle className="text-sm font-medium">
                {t('dashboard.program_info.completed_cost')}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <div className="text-xl font-bold">-</div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Bell className="size-6" />
              {t('dashboard.alerts.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="mb-2 border-b pb-1 font-semibold">
                {t('dashboard.alerts.expired_residence')}
              </h3>
              {expiredResidences.length > 0 ? (
                <ul className="space-y-1 text-sm">
                  {expiredResidences.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>{item.name}</span>
                      <span className="text-muted-foreground">{`[${item.date}]`}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t('dashboard.alerts.no_alerts')}
                </p>
              )}
            </div>
            <div>
              <h3 className="mb-2 border-b pb-1 font-semibold">
                {t('dashboard.alerts.expired_passport')}
              </h3>
              {expiredPassports.length > 0 ? (
                <ul className="space-y-1 text-sm">
                  {expiredPassports.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>{item.name}</span>
                      <span className="text-muted-foreground">{`[${item.date}]`}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t('dashboard.alerts.no_alerts')}
                </p>
              )}
            </div>
            <div>
              <h3 className="mb-2 border-b pb-1 font-semibold">
                {t('dashboard.alerts.expired_license')}
              </h3>
              {expiredDrivingLicenses.length > 0 ? (
                <ul className="space-y-1 text-sm">
                  {expiredDrivingLicenses.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>{item.name}</span>
                      <span className="text-muted-foreground">{`[${item.date}]`}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t('dashboard.alerts.no_alerts')}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      {/* <TutorialVideoPlayer /> */}
    </div>
  );
}
