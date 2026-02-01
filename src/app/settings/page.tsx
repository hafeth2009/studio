'use client';
import { useAdmin } from '@/hooks/use-admin';
import React from 'react';
import {
  LoaderCircle,
  Users,
  Palette,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTheme } from 'next-themes';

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

      const roleDocRef = doc(firestore, 'roles_admin', user.uid);
      await setDocumentNonBlocking(roleDocRef, {});

      toast({
        title: t('admin_page.bootstrap.toast.success_title'),
        description: t('admin_page.bootstrap.toast.success_description'),
      });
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
    <Card>
      <CardHeader className="items-center text-center">
        <ShieldCheck className="size-12 text-primary" />
        <CardTitle className="text-2xl">
          {t('admin_page.bootstrap.title')}
        </CardTitle>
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

function PreferencesSettings() {
  const { t, locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">
          {t('settings_page.preferences.title')}
        </CardTitle>
        <CardDescription>
          {t('settings_page.preferences.description')}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="language">
            {t('settings_page.preferences.language')}
          </Label>
          <Select
            value={locale}
            onValueChange={(value) => setLocale(value as 'en' | 'ar')}
          >
            <SelectTrigger id="language" className="w-full">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="ar">العربية</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="theme">{t('settings_page.preferences.theme')}</Label>
          <Select
            value={theme}
            onValueChange={(value) => value && setTheme(value)}
          >
            <SelectTrigger id="theme" className="w-full">
              <SelectValue placeholder="Select theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="light">
                {t('settings_page.preferences.light')}
              </SelectItem>
              <SelectItem value="dark">
                {t('settings_page.preferences.dark')}
              </SelectItem>
              <SelectItem value="system">
                {t('settings_page.preferences.system')}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SettingsPage() {
  const { isAdmin, canBootstrap, isAdminLoading } = useAdmin();
  const { t } = useLocale();

  if (isAdminLoading) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <LoaderCircle className="size-8 animate-spin" />
      </div>
    );
  }

  if (canBootstrap) {
    return (
      <div className="flex flex-col gap-6">
        <div className="space-y-1">
          <h1 className="font-headline text-2xl font-semibold">
            {t('settings_page.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('settings_page.description')}
          </p>
        </div>
        <BootstrapAdmin />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1">
        <h1 className="font-headline text-2xl font-semibold">
          {t('settings_page.title')}
        </h1>
        <p className="text-muted-foreground">
          {t('settings_page.description')}
        </p>
      </div>

      <Tabs defaultValue="preferences">
        <TabsList className="grid w-full grid-cols-1 md:w-auto md:grid-cols-2">
          <TabsTrigger value="preferences">
            <Palette className="me-2" />
            {t('settings_page.tabs.preferences')}
          </TabsTrigger>
          {isAdmin && (
            <TabsTrigger value="users">
              <Users className="me-2" />
              {t('settings_page.tabs.users')}
            </TabsTrigger>
          )}
        </TabsList>
        <TabsContent value="preferences">
          <PreferencesSettings />
        </TabsContent>
        {isAdmin && (
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">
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
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
