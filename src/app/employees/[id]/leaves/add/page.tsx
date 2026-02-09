'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  addDocumentNonBlocking,
  useDoc,
  useMemoFirebase,
  useCollection,
  useUser,
} from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Home, LoaderCircle, PlusCircle } from 'lucide-react';
import type { Employee } from '@/app/employees/view/[id]/page';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';
import dayjs from 'dayjs';

const leaveRequestSchema = z.object({
  leaveTypeId: z.string().min(1, 'Leave type is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  reason: z.string().optional(),
  days: z.coerce.number().min(1, 'Number of days must be at least 1'),
}).refine((data) => {
    if (data.startDate && data.endDate) {
        return dayjs(data.endDate).isAfter(dayjs(data.startDate)) || dayjs(data.endDate).isSame(dayjs(data.startDate));
    }
    return true;
}, {
    message: "End date must be after or same as start date",
    path: ['endDate'],
});

type FormData = z.infer<typeof leaveRequestSchema>;

export default function AddLeaveRequestPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const employeeId = params.id as string;
  const { user } = useUser();

  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading: isLoadingEmployee } = useDoc<Employee>(employeeDocRef);

  const leaveTypesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'leaveTypes') : null),
    [firestore]
  );
  const { data: leaveTypes, isLoading: isLoadingLeaveTypes } = useCollection(leaveTypesQuery);

  const form = useForm<FormData>({
    resolver: zodResolver(leaveRequestSchema),
    defaultValues: {
      leaveTypeId: '',
      startDate: dayjs().format('YYYY-MM-DD'),
      endDate: '',
      reason: '',
      days: 1,
    },
  });

  const startDate = form.watch('startDate');
  const endDate = form.watch('endDate');

  useEffect(() => {
    if (startDate && endDate) {
      const start = dayjs(startDate);
      const end = dayjs(endDate);
      if (end.isAfter(start) || end.isSame(start)) {
        const diff = end.diff(start, 'day') + 1;
        form.setValue('days', diff);
      } else {
        form.setValue('days', 1);
      }
    }
  }, [startDate, endDate, form]);


  const onSubmit = (values: FormData) => {
    if (!firestore || !user) return;
    const leavesCollection = collection(firestore, `employees/${employeeId}/leaves`);
    addDocumentNonBlocking(leavesCollection, { 
        ...values, 
        employeeId, 
        status: 'Pending',
        createdAt: new Date(),
    });
    toast({
      title: t('leaves_page.add_page.toast.success_title'),
    });
    router.push(`/employees/view/${employeeId}`);
  };

  const isLoading = isLoadingEmployee || isLoadingLeaveTypes;

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-start justify-between">
        <div>
            <h1 className="font-headline text-2xl font-semibold text-primary">
                {employee?.nameAr || '...'}
            </h1>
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
                        <Link href="/employees">{t('nav.employees')}</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href={`/employees/view/${employeeId}`}>{employee?.nameAr || '...'}</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbPage>
                    {t('leaves_page.add_page.breadcrumb')}
                    </BreadcrumbPage>
                </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
      </header>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border rounded-lg p-6">
                <div className="space-y-6">
                    <FormField control={form.control} name="startDate" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('leaves_page.add_page.form.start_date')}</FormLabel>
                            <FormControl><Input type="date" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="endDate" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('leaves_page.add_page.form.end_date')}</FormLabel>
                            <FormControl><Input type="date" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
                <div className="space-y-6">
                     <FormField control={form.control} name="leaveTypeId" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('leaves_page.add_page.form.leave_type')}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value} dir={dir}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder={t('leaves_page.add_page.form.leave_type_placeholder')} />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {leaveTypes?.map((type) => (
                                        <SelectItem key={type.id} value={type.id}>{type.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="days" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('leaves_page.add_page.form.days')}</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            </div>
            
            <div className="space-y-2">
                 <FormField control={form.control} name="reason" render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('leaves_page.add_page.form.reason')}</FormLabel>
                        <FormControl>
                            <Textarea rows={6} placeholder={t('leaves_page.add_page.form.reason_placeholder')} {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>

            <div className="flex justify-between items-center">
                 <Button type="button" variant="outline">
                    <PlusCircle className="me-2 size-4" />
                    {t('leaves_page.add_page.form.attachments')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                    {t('leaves_page.add_page.form.save_button')}
                </Button>
            </div>
        </form>
      </Form>
    </div>
  );
}
