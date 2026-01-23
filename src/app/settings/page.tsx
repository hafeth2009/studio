'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import { useLocale } from '@/hooks/use-locale';
import { useTheme } from 'next-themes';
import { useUser } from '@/firebase';

export default function SettingsPage() {
  const { t, locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();
  const { user } = useUser();

  return (
    <div className="grid gap-6">
        <Card>
        <CardHeader>
            <CardTitle className="font-headline">{t('settings_page.profile.title')}</CardTitle>
            <CardDescription>{t('settings_page.profile.description')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <Label>{t('settings_page.profile.name')}</Label>
                <p className="text-sm text-muted-foreground">{user?.displayName || 'N/A'}</p>
            </div>
            <div>
                <Label>{t('settings_page.profile.email')}</Label>
                <p className="text-sm text-muted-foreground">{user?.email || 'N/A'}</p>
            </div>
        </CardContent>
        </Card>

        <Card>
        <CardHeader>
            <CardTitle className="font-headline">{t('settings_page.preferences.title')}</CardTitle>
            <CardDescription>
            {t('settings_page.preferences.description')}
            </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
                <Label htmlFor="language">{t('settings_page.preferences.language')}</Label>
                <Select value={locale} onValueChange={(value) => setLocale(value as 'en' | 'ar')}>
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
                <Select value={theme} onValueChange={(value) => value && setTheme(value)}>
                <SelectTrigger id="theme" className="w-full">
                    <SelectValue placeholder="Select theme" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="light">{t('settings_page.preferences.light')}</SelectItem>
                    <SelectItem value="dark">{t('settings_page.preferences.dark')}</SelectItem>
                    <SelectItem value="system">{t('settings_page.preferences.system')}</SelectItem>
                </SelectContent>
                </Select>
            </div>
        </CardContent>
        <CardFooter>
            <Button>{t('settings_page.preferences.save_button')}</Button>
        </CardFooter>
        </Card>
    </div>
  );
}
