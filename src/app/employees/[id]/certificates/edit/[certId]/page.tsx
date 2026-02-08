'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  setDocumentNonBlocking,
  useDoc,
  useMemoFirebase,
} from '@/firebase';
import { doc } from 'firebase/firestore';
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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { useEffect } from 'react';
import dayjs from 'dayjs';

const certificateSchema = z.object({
  degree: z.string().min(1, 'Degree is required'),
  issuer: z.string().min(1, 'Issuer is required'),
  startDate: z.string().optional(),
  endDate: z.string().min(1, 'End date is required'),
  grade: z.string().optional(),
});

type FormData = z.infer<typeof certificateSchema>;

export default function EditCertificatePage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const employeeId = params.id as string;
  const certId = params.certId as string;

  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading: isLoadingEmployee } = useDoc<Employee>(employeeDocRef);
  
  const certDocRef = useMemoFirebase(
    () => (firestore && employeeId && certId ? doc(firestore, `employees/${employeeId}/certificates`, certId) : null),
    [firestore, employeeId, certId]
  );
  const { data: certificate, isLoading: isLoadingCert } = useDoc<FormData>(certDocRef);

  const form = useForm<FormData>({
    resolver: zodResolver(certificateSchema),
    defaultValues: {
      degree: '',
      issuer: '',
      startDate: '',
      endDate: '',
      grade: '',
    },
  });

  useEffect(() => {
    if (certificate) {
      form.reset({
          ...certificate,
          startDate: certificate.startDate ? dayjs(certificate.startDate).format('YYYY-MM-DD') : '',
          endDate: certificate.endDate ? dayjs(certificate.endDate).format('YYYY-MM-DD') : '',
      });
    }
  }, [certificate, form]);

  const onSubmit = (values: FormData) => {
    if (!certDocRef) return;
    setDocumentNonBlocking(certDocRef, values, { merge: true });
    toast({
      title: t('employees_page.certificates_tab.toast.edit_success_title'),
    });
    router.push(`/employees/view/${employeeId}`);
  };

  if (isLoadingEmployee || isLoadingCert) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/employees">{t('nav.employees')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/employees/view/${employeeId}`}>
                {employee?.nameAr || '...'}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>
              {t('employees_page.certificates_tab.edit_title')}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('employees_page.certificates_tab.edit_title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                    <FormField control={form.control} name="degree" render={({ field }) => (
                        <FormItem><FormLabel>{t('employees_page.certificates_tab.form.degree')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="issuer" render={({ field }) => (
                        <FormItem><FormLabel>{t('employees_page.certificates_tab.form.issuer')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="startDate" render={({ field }) => (
                        <FormItem><FormLabel>{t('employees_page.certificates_tab.form.start_date')}</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="endDate" render={({ field }) => (
                        <FormItem><FormLabel>{t('employees_page.certificates_tab.form.end_date')}</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="grade" render={({ field }) => (
                        <FormItem><FormLabel>{t('employees_page.certificates_tab.form.grade')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                 <div className="flex items-center gap-4 pt-4">
                    <Button type="button" variant="outline">
                        <PlusCircle className="me-2 size-4" />
                        {t('employees_page.certificates_tab.form.attachments')}
                    </Button>
                </div>
              <div className="flex justify-start gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  {t('edit_page.form.cancel_button')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('edit_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
