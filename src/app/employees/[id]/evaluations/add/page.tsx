'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  addDocumentNonBlocking,
  useDoc,
  useMemoFirebase,
  useUser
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
import { Card, CardContent } from '@/components/ui/card';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { Home, LoaderCircle, FilePen, Printer, Star, CalendarDays, Cog } from 'lucide-react';
import type { Employee } from '@/app/employees/view/[id]/page';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';

const evaluationSchema = z.object({
  templateUsed: z.string().min(1, 'Template is required'),
  periodFrom: z.string().min(1, 'Start date is required'),
  periodTo: z.string().min(1, 'End date is required'),
  title: z.string().min(1, 'Title is required'),
});

type FormData = z.infer<typeof evaluationSchema>;

export default function AddEmployeeEvaluationPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { user } = useUser();
  const employeeId = params.id as string;

  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading: isLoadingEmployee } = useDoc<Employee>(employeeDocRef);

  const form = useForm<FormData>({
    resolver: zodResolver(evaluationSchema),
    defaultValues: {
      templateUsed: '',
      periodFrom: '',
      periodTo: '',
      title: '',
    },
  });

  const onSubmit = (values: FormData) => {
    if (!firestore || !user) return;
    const evaluationsCollection = collection(firestore, `employees/${employeeId}/evaluations`);
    addDocumentNonBlocking(evaluationsCollection, {
      ...values,
      employeeId,
      evaluatorId: user.uid,
      evaluatorName: user.displayName || user.email,
      createdAt: new Date(),
    });
    toast({
      title: t('evaluations_page.add_page.toast.success_title'),
    });
    router.push(`/employees/view/${employeeId}`);
  };

  if (isLoadingEmployee) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
      </div>
    );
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
                    {t('leaves_page.all_leaves')}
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
                  <Link href="#">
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

      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-sm space-y-6">
              <FormField
                control={form.control}
                name="templateUsed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('evaluations_page.add_page.form.template')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} dir={dir}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('evaluations_page.add_page.form.template_placeholder')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="annual">{t('evaluations_page.add_page.templates.annual')}</SelectItem>
                        <SelectItem value="probation">{t('evaluations_page.add_page.templates.probation')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="periodFrom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('evaluations_page.add_page.form.period_from')}</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="periodTo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('evaluations_page.add_page.form.period_to')}</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('evaluations_page.add_page.form.title')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-start">
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('evaluations_page.add_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
