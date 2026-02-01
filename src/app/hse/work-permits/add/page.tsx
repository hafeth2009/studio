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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/hooks/use-locale';
import { Home, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export default function AddWorkPermitPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const employeesQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'employees') : null), [firestore]);
  const { data: employees, isLoading: isLoadingEmployees } = useCollection(employeesQuery);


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
              <Link href="/hse">{t('nav.hse')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('hse_page.work_permits.add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('hse_page.work_permits.add_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid max-w-2xl gap-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="permit-number">{t('hse_page.work_permits.add_page.permit_number')}</Label>
                <Input id="permit-number" placeholder={t('hse_page.work_permits.add_page.permit_number_placeholder')} />
              </div>
              <div className="flex flex-col items-center justify-center gap-4 row-span-4">
                  <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                      <ImageIcon className="size-16 text-muted-foreground" />
                  </div>
                  <Button type="button">{t('hse_page.work_permits.add_page.upload_image')}</Button>
              </div>
              <div className="space-y-2">
                <Label htmlFor="permit-issuer">{t('hse_page.work_permits.add_page.issuer')}</Label>
                <Select dir="rtl" disabled={isLoadingEmployees}>
                  <SelectTrigger id="permit-issuer">
                    <SelectValue placeholder={t('hse_page.work_permits.add_page.select_employee_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    {employees?.map((employee) => (
                      <SelectItem key={employee.id} value={employee.id}>
                        {employee.nameAr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="permit-receiver">{t('hse_page.work_permits.add_page.receiver')}</Label>
                <Select dir="rtl" disabled={isLoadingEmployees}>
                  <SelectTrigger id="permit-receiver">
                    <SelectValue placeholder={t('hse_page.work_permits.add_page.select_employee_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    {employees?.map((employee) => (
                      <SelectItem key={employee.id} value={employee.id}>
                        {employee.nameAr}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
               <div className="space-y-2">
                <Label htmlFor="start-date">{t('hse_page.work_permits.add_page.start_date')}</Label>
                <Input id="start-date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-date">{t('hse_page.work_permits.add_page.end_date')}</Label>
                <Input id="end-date" type="date" />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline">{t('hse_page.work_permits.add_page.cancel_button')}</Button>
              <Button type="submit">{t('hse_page.work_permits.add_page.save_button')}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
