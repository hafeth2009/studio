'use client';
import { useAdmin } from '@/hooks/use-admin';
import { useRouter } from 'next/navigation';
import React from 'react';
import { LoaderCircle } from 'lucide-react';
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
      <h1 className="font-headline text-2xl font-semibold">
        {t('admin_page.title')}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('admin_page.user_management.title')}</CardTitle>
          <CardDescription>
            {t('admin_page.user_management.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UserManagement />
        </CardContent>
      </Card>
    </div>
  );
}
