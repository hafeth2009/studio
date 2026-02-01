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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/hooks/use-locale';
import { Home } from 'lucide-react';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export default function AddAttendancePage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const employeesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'employees') : null, [firestore]);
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
              <Link href="/attendance">
                {t('nav.attendance_absence')}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('attendance_page.add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('attendance_page.add_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid max-w-lg gap-6">
             <div className="grid gap-2">
                <Label htmlFor="employee">{t('attendance_page.add_page.form.employee')}</Label>
                <Select dir="rtl" disabled={isLoadingEmployees}>
                  <SelectTrigger id="employee">
                    <SelectValue placeholder={t('attendance_page.add_page.form.employee_placeholder')} />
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
            <div className="grid gap-2">
              <Label htmlFor="date">{t('attendance_page.add_page.form.date')}</Label>
              <Input id="date" type="date" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="check-in">{t('attendance_page.add_page.form.check_in')}</Label>
                    <Input id="check-in" type="time" />
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="check-out">{t('attendance_page.add_page.form.check_out')}</Label>
                    <Input id="check-out" type="time" />
                </div>
            </div>
             <div className="grid gap-2">
                <Label htmlFor="status">{t('attendance_page.add_page.form.status')}</Label>
                <Select dir="rtl">
                  <SelectTrigger id="status">
                    <SelectValue placeholder={t('attendance_page.add_page.form.status_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="present">{t('attendance_page.statuses.present')}</SelectItem>
                    <SelectItem value="absent">{t('attendance_page.statuses.absent')}</SelectItem>
                    <SelectItem value="late">{t('attendance_page.statuses.late')}</SelectItem>
                    <SelectItem value="on_leave">{t('attendance_page.statuses.on_leave')}</SelectItem>
                  </SelectContent>
                </Select>
            </div>
             <div className="grid gap-2">
              <Label htmlFor="notes">{t('attendance_page.add_page.form.notes')}</Label>
              <Textarea id="notes" placeholder={t('attendance_page.add_page.form.notes_placeholder')} />
            </div>

            <div className="flex justify-end gap-2">
                <Button type="button" variant="outline">{t('attendance_page.add_page.form.cancel_button')}</Button>
                <Button type="submit">{t('attendance_page.add_page.form.save_button')}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
