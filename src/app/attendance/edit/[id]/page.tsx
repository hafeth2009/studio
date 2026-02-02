'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase, useCollection, setDocumentNonBlocking } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Home, LoaderCircle } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  employeeId: z.string().min(1, 'Employee is required'),
  date: z.string().min(1, 'Date is required'),
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  status: z.enum(['Present', 'Absent', 'Late', 'On Leave']),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;
type AttendanceRecord = FormData;

export default function EditAttendancePage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const recordId = params.id as string;

  const docRef = useMemoFirebase(() => (firestore && recordId ? doc(firestore, 'attendance', recordId) : null), [firestore, recordId]);
  const { data: record, isLoading: isLoadingRecord } = useDoc<AttendanceRecord>(docRef);

  const employeesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'employees') : null, [firestore]);
  const { data: employees, isLoading: isLoadingEmployees } = useCollection(employeesQuery);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });
  
  useEffect(() => {
    if (record) {
      form.reset(record);
    }
  }, [record, form]);

  const onSubmit = (values: FormData) => {
    if (!docRef) return;
    setDocumentNonBlocking(docRef, values, { merge: true });
    toast({
      title: t('attendance_page.edit_page.toast.success_title'),
      description: t('attendance_page.edit_page.toast.success_description'),
    });
    router.push('/attendance');
  };
  
  const isLoading = isLoadingRecord || isLoadingEmployees;

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/attendance">{t('nav.attendance_absence')}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('attendance_page.edit_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('attendance_page.edit_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
            {isLoading ? (
                 <div className="flex h-64 items-center justify-center">
                    <LoaderCircle className="animate-spin" />
                </div>
            ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid max-w-lg gap-6">
              <FormField
                control={form.control}
                name="employeeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('attendance_page.add_page.form.employee')}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} dir={dir} disabled>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('attendance_page.add_page.form.employee_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {employees?.map((employee) => (
                          <SelectItem key={employee.id} value={employee.id}>
                            {employee.nameAr}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('attendance_page.add_page.form.date')}</FormLabel>
                    <FormControl><Input type="date" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="checkIn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('attendance_page.add_page.form.check_in')}</FormLabel>
                      <FormControl><Input type="time" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="checkOut"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('attendance_page.add_page.form.check_out')}</FormLabel>
                      <FormControl><Input type="time" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('attendance_page.add_page.form.status')}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} dir={dir}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('attendance_page.add_page.form.status_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Present">{t('attendance_page.statuses.present')}</SelectItem>
                        <SelectItem value="Absent">{t('attendance_page.statuses.absent')}</SelectItem>
                        <SelectItem value="Late">{t('attendance_page.statuses.late')}</SelectItem>
                        <SelectItem value="On Leave">{t('attendance_page.statuses.on_leave')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('attendance_page.add_page.form.notes')}</FormLabel>
                    <FormControl><Textarea placeholder={t('attendance_page.add_page.form.notes_placeholder')} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => router.back()}>{t('attendance_page.add_page.form.cancel_button')}</Button>
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                    {t('attendance_page.edit_page.form.save_button')}
                  </Button>
              </div>
            </form>
          </Form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
