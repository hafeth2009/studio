'use client';
import { useAdmin } from '@/hooks/use-admin';
import { useRouter } from 'next/navigation';
import React from 'react';
import { LoaderCircle, Settings, Users, ShieldAlert } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { UserManagement } from './components/user-management';

export default function AdminPage() {
  const { isAdmin, isAdminLoading } = useAdmin();
  const router = useRouter();
  const { t } = useLocale();

  React.useEffect(() => {
    if (!isAdminLoading && !isAdmin) {
      router.push('/');
    }
  }, [isAdmin, isAdminLoading, router]);

  if (isAdminLoading) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <LoaderCircle className="size-8 animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return null; // Redirecting...
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="font-headline text-2xl font-semibold">
          {t('admin_page.title')}
        </h1>
        <p className="text-muted-foreground">{t('admin_page.description')}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users />
              {t('admin_page.user_management.title')}
            </CardTitle>
            <CardDescription>
              {t('admin_page.user_management.description')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UserManagement />
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings />
                    {t('admin_page.system_settings.title')}
                </CardTitle>
                 <CardDescription>
                    {t('admin_page.system_settings.description')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
                    <h2 className="text-xl font-semibold">{t('coming_soon.title')}</h2>
                    <p className="max-w-md text-muted-foreground">{t('admin_page.system_settings.coming_soon')}</p>
                </div>
            </CardContent>
        </Card>

         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <ShieldAlert />
                    {t('admin_page.security_log.title')}
                </CardTitle>
                 <CardDescription>
                    {t('admin_page.security_log.description')}
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
                    <h2 className="text-xl font-semibold">{t('coming_soon.title')}</h2>
                    <p className="max-w-md text-muted-foreground">{t('admin_page.security_log.coming_soon')}</p>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
