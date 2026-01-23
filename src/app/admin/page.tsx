'use client';
import { useAdmin } from '@/hooks/use-admin';
import { useRouter } from 'next/navigation';
import React from 'react';
import {
  LoaderCircle,
  Settings,
  Users,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserManagement } from './components/user-management';
import { useUser, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

function BootstrapAdmin() {
  const { t } = useLocale();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isBootstrapping, setIsBootstrapping] = React.useState(false);

  const handleBootstrap = async () => {
    if (!user || !firestore) return;
    setIsBootstrapping(true);
    try {
      // 1. Create an employee document for the user
      const employeeDocRef = doc(firestore, 'employees', user.uid);
      await setDocumentNonBlocking(employeeDocRef, {
        nameAr: user.displayName || t('admin_page.bootstrap.default_name_ar'),
        nameEn: user.displayName || t('admin_page.bootstrap.default_name_en'),
        email: user.email,
        status: 'Active',
        branch: 'main',
        department: 'Management',
        jobTitle: 'Administrator',
        team: 'Management',
        identityNumber: '0000000000',
        nationality: 'سعودي',
      });

      // 2. Create the admin role document
      const roleDocRef = doc(firestore, 'roles_admin', user.uid);
      await setDocumentNonBlocking(roleDocRef, {});

      toast({
        title: t('admin_page.bootstrap.toast.success_title'),
        description: t('admin_page.bootstrap.toast.success_description'),
      });
      // The page will automatically reload due to state changes in useAdmin
    } catch (error) {
      console.error('Error bootstrapping admin:', error);
      toast({
        variant: 'destructive',
        title: t('admin_page.bootstrap.toast.error_title'),
        description: t('admin_page.bootstrap.toast.error_description'),
      });
    } finally {
      setIsBootstrapping(false);
    }
  };

  return (
    <Card className="lg:col-span-2">
      <CardHeader className="items-center text-center">
        <ShieldCheck className="size-12 text-primary" />
        <CardTitle className="text-2xl">{t('admin_page.bootstrap.title')}</CardTitle>
        <CardDescription>
          {t('admin_page.bootstrap.description')}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Button onClick={handleBootstrap} disabled={isBootstrapping}>
          {isBootstrapping && <LoaderCircle className="me-2 animate-spin" />}
          {t('admin_page.bootstrap.cta_button')}
        </Button>
      </CardContent>
    </Card>
  );
}

export default function AdminPage() {
  const { isAdmin, canBootstrap, isAdminLoading } = useAdmin();
  const router = useRouter();
  const { t } = useLocale();

  React.useEffect(() => {
    if (!isAdminLoading && !isAdmin && !canBootstrap) {
      router.push('/');
    }
  }, [isAdmin, canBootstrap, isAdminLoading, router]);

  if (isAdminLoading) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <LoaderCircle className="size-8 animate-spin" />
      </div>
    );
  }

  if (!isAdmin && !canBootstrap) {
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
        {canBootstrap && <BootstrapAdmin />}

        {isAdmin && (
          <>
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
                  <h2 className="text-xl font-semibold">
                    {t('coming_soon.title')}
                  </h2>
                  <p className="max-w-md text-muted-foreground">
                    {t('admin_page.system_settings.coming_soon')}
                  </p>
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
                  <h2 className="text-xl font-semibold">
                    {t('coming_soon.title')}
                  </h2>
                  <p className="max-w-md text-muted-foreground">
                    {t('admin_page.security_log.coming_soon')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
