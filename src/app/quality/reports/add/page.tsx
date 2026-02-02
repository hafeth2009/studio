'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  addDocumentNonBlocking,
  useUser,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import { collection } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { Home, LoaderCircle } from 'lucide-react';

const formSchema = z.object({
  reportNumber: z.string().min(1, 'Report number is required'),
  inspectionDate: z.string().min(1, 'Inspection date is required'),
  description: z.string().min(1, 'Description is required'),
  projectId: z.string().min(1, 'Project is required'),
  inspectorId: z.string().min(1, 'Inspector is required'),
  status: z.enum(['Passed', 'Failed']),
});

type FormData = z.infer<typeof formSchema>;

export default function AddQualityReportPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const projectsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'projects') : null),
    [firestore]
  );
  const { data: projects, isLoading: isLoadingProjects } = useCollection(projectsQuery);

  const employeesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'employees') : null),
    [firestore]
  );
  const { data: employees, isLoading: isLoadingEmployees } = useCollection(employeesQuery);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reportNumber: '',
      inspectionDate: new Date().toISOString().split('T')[0],
      description: '',
      projectId: '',
      inspectorId: '',
      status: 'Passed',
    },
  });

  const onSubmit = (values: FormData) => {
    if (!firestore) return;
    const reportsCollection = collection(firestore, 'qualityReports');
    addDocumentNonBlocking(reportsCollection, {
      ...values,
      inspectionDate: new Date(values.inspectionDate),
    });
    toast({
      title: t('quality_page.reports_add_page.toast.success_title'),
      description: t('quality_page.reports_add_page.toast.success_description'),
    });
    router.push('/quality');
  };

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
              <Link href="/quality">{t('nav.quality')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('quality_page.reports_add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('quality_page.reports_add_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-2xl space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="reportNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('quality_page.reports_add_page.form.report_number')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('quality_page.reports_add_page.form.report_number_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="inspectionDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('quality_page.reports_add_page.form.inspection_date')}</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="projectId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('quality_page.reports_add_page.form.project')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} dir={dir} disabled={isLoadingProjects}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('quality_page.reports_add_page.form.project_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {projects?.map((project) => (
                            <SelectItem key={project.id} value={project.id}>{project.name} (#{project.measurementNumber})</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="inspectorId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('quality_page.reports_add_page.form.inspector')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} dir={dir} disabled={isLoadingEmployees}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('quality_page.reports_add_page.form.inspector_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {employees?.map((employee) => (
                            <SelectItem key={employee.id} value={employee.id}>{employee.nameAr}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('quality_page.reports_add_page.form.status')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Passed">{t('quality_page.reports.status.passed')}</SelectItem>
                          <SelectItem value="Failed">{t('quality_page.reports.status.failed')}</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>{t('quality_page.reports_add_page.form.description')}</FormLabel>
                      <FormControl>
                        <Textarea rows={5} placeholder={t('quality_page.reports_add_page.form.description_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  {t('quality_page.reports_add_page.form.cancel_button')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('quality_page.reports_add_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
