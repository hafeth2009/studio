'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocale } from '@/hooks/use-locale';
import { Home } from 'lucide-react';
import Link from 'next/link';

export default function AddCompanyBranchPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/" className="flex items-center gap-2">
                <Home className="size-4" />
                {t('nav.main_screen')}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/company-branches">
                {t('nav.company_branches')}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('company_branches_page.add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('company_branches_page.add_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid max-w-lg gap-6">
            <div className="grid gap-2">
              <Label htmlFor="branch-name">{t('company_branches_page.add_page.form.branch_name')}</Label>
              <Input id="branch-name" placeholder={t('company_branches_page.add_page.form.branch_name_placeholder')} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="city">{t('company_branches_page.add_page.form.city')}</Label>
              <Input id="city" placeholder={t('company_branches_page.add_page.form.city_placeholder')} />
            </div>
            <div className="flex justify-end gap-2">
                <Button type="button" variant="outline">{t('company_branches_page.add_page.form.cancel_button')}</Button>
                <Button type="submit">{t('company_branches_page.add_page.form.save_button')}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
