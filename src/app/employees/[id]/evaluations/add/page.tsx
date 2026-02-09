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
import { LoaderCircle } from 'lucide-react';
import type { Employee } from '@/app/employees/view/[id]/page';
import { EmployeeViewHeader } from '../../../components/employee-view-header';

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
      <EmployeeViewHeader
        employeeId={employeeId}
        employeeNameAr={employee?.nameAr}
        employeeNameEn={employee?.nameEn}
      />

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
