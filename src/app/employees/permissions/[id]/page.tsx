'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking, WithId } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle, Lock } from 'lucide-react';
import Link from 'next/link';
import type { Employee } from '@/app/employees/view/[id]/page';

const permissionsList = [
    { id: 'employee_affairs', labelKey: 'permissions.employee_affairs' },
    { id: 'company_branches', labelKey: 'permissions.company_branches' },
    { id: 'company_departments', labelKey: 'permissions.company_departments' },
    { id: 'job_titles', labelKey: 'permissions.job_titles' },
    { id: 'company_vehicles', labelKey: 'permissions.company_vehicles' },
    { id: 'news_alerts', labelKey: 'permissions.news_alerts' },
    { id: 'teams', labelKey: 'permissions.teams' },
    { id: 'inventory', labelKey: 'permissions.inventory' },
    { id: 'covenants_properties', labelKey: 'permissions.covenants_properties' },
    { id: 'measurements', labelKey: 'permissions.measurements' },
    { id: 'settings', labelKey: 'permissions.settings' },
    { id: 'work_program', labelKey: 'permissions.work_program' },
  ];

const formSchema = z.object({
  permissions: z.array(z.string()).default([]),
});

type FormData = z.infer<typeof formSchema>;

export default function EmployeePermissionsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const employeeId = params.id as string;

  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading } = useDoc<Employee & { permissions?: string[] }>(employeeDocRef);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      permissions: [],
    },
  });

  useEffect(() => {
    if (employee && employee.permissions) {
      form.reset({ permissions: employee.permissions });
    }
  }, [employee, form]);

  const onSubmit = (values: FormData) => {
    if (!employeeDocRef) return;
    setDocumentNonBlocking(employeeDocRef, { permissions: values.permissions }, { merge: true });
    toast({
      title: t('employees_page.permissions_page.toast.success_title'),
      description: t('employees_page.permissions_page.toast.success_description'),
    });
    router.push(`/employees/view/${employeeId}`);
  };
  
  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
      </div>
    );
  }

  if (!employee) {
    return (
        <div className="flex h-64 flex-col items-center justify-center gap-4">
            <p>{t('employees_page.view_page.not_found')}</p>
            <Button asChild><Link href="/employees">{t('employees_page.view_page.back_to_employees')}</Link></Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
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
                <Link href={`/employees/view/${employeeId}`}>{employee.nameAr}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('employees_page.permissions_page.breadcrumb')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex items-center justify-between">
         <h1 className="font-headline text-2xl font-semibold text-primary">{t('employees_page.permissions_page.title')}</h1>
      </div>


      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>{employee.nameAr}</CardTitle>
                    <CardDescription>{t('employees_page.permissions_page.description')}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {permissionsList.map((permission) => (
                        <FormField
                            key={permission.id}
                            control={form.control}
                            name="permissions"
                            render={({ field }) => {
                                return (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <FormLabel className="text-base font-normal">{t(permission.labelKey as any)}</FormLabel>
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(permission.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...(field.value ?? []), permission.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                (value) => value !== permission.id
                                                )
                                            );
                                        }}
                                    />
                                    </FormControl>
                                </FormItem>
                                );
                            }}
                         />
                    ))}
                </CardContent>
            </Card>

            <div className="flex justify-start">
                 <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('employees_page.permissions_page.form.save_button')}
                </Button>
            </div>
        </form>
      </Form>
    </div>
  );
}

