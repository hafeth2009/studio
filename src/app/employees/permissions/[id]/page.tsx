'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking, WithId, useCollection } from '@/firebase';
import { collection, query, doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle, FilePen, Printer, Star, CalendarDays, Cog, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import type { Employee } from '@/app/employees/view/[id]/page';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


const permissionsList = [
    { id: 'employee_affairs', labelKey: 'permissions.employee_affairs' },
    { id: 'company_branches', labelKey: 'permissions.company_branches' },
    { id: 'company_departments', labelKey: 'permissions.company_departments' },
    { id: 'job_titles', labelKey: 'permissions.job_titles' },
    { id: 'covenants_properties', labelKey: 'permissions.covenants_properties' },
    { id: 'evaluations', labelKey: 'permissions.evaluations' },
    { id: 'company_vehicles', labelKey: 'permissions.company_vehicles' },
    { id: 'news_alerts', labelKey: 'permissions.news_alerts' },
    { id: 'teams', labelKey: 'permissions.teams' },
    { id: 'inventory', labelKey: 'permissions.inventory' },
    { id: 'measurements', labelKey: 'permissions.measurements' },
    { id: 'settings', labelKey: 'permissions.settings' },
    { id: 'extracts', labelKey: 'permissions.extracts' },
    { id: 'important_links', labelKey: 'permissions.important_links' },
    { id: 'agenda', labelKey: 'permissions.agenda' },
    { id: 'company_information', labelKey: 'permissions.company_information' },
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
  
  const leavesQuery = useMemoFirebase(() => {
    if (!firestore || !employeeId) return null;
    return query(collection(firestore, `employees/${employeeId}/leaves`));
  }, [firestore, employeeId]);
  const { data: leaves } = useCollection(leavesQuery);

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
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-primary">
          {employee?.nameAr} <span className="text-muted-foreground">&raquo;</span> {employee?.nameEn}
        </h1>
        <div className="flex items-center gap-2">
            <Button variant="outline" asChild><Link href="/"><Home /></Link></Button>
            <Button variant="outline" asChild><Link href={`/employees/edit/${employeeId}`}><FilePen /></Link></Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="outline">{t('employees_page.view_page.print')} <ChevronDown className="ms-2 size-4" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent><DropdownMenuItem>...</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-rose-600 text-white hover:bg-rose-700">
                  <Star className="me-2 size-4" />
                  {t('nav.evaluations')}
                  <ChevronDown className="ms-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/evaluations/add`}>
                    {t('evaluations_page.add_evaluation')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/evaluations`}>
                    {t('evaluations_page.view_all_evaluations')}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-red-500 text-white hover:bg-red-600">
                  <CalendarDays className="me-2 size-4" />
                  {t('nav.leaves')}
                  <ChevronDown className="ms-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/leaves/add`}>
                    {t('leaves_page.add_leave')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/leaves`}>
                    {t('leaves_page.all_leaves')} {leaves ? `(${leaves.length})` : ''}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-yellow-500 text-white hover:bg-yellow-600">
                  <Cog className="me-2 size-4" />
                  {t('employees_page.view_page.permissions')}
                  <ChevronDown className="ms-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/permissions/${employeeId}/view`}>
                    {t('employees_page.view_page.user_permissions')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/permissions/${employeeId}`}>
                    {t('employees_page.view_page.manage_permissions')}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </header>

      <h1 className="font-headline text-2xl font-semibold text-primary">{t('employees_page.permissions_page.title')}</h1>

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
                  {t('edit_page.form.save_button')}
                </Button>
            </div>
        </form>
      </Form>
    </div>
  );
}
