'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, addDocument, useUser } from '@/firebase';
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
  type: z.enum(['Alert', 'Urgent']),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  showToDepartments: z.string().min(1, 'Department visibility is required'),
  showToEmployees: z.string().min(1, 'Employee visibility is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function AddAlertPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const { user } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: 'Urgent',
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      showToDepartments: 'all',
      showToEmployees: 'all',
    },
  });

  const onSubmit = async (values: FormData) => {
    if (!firestore || !user) return;
    const alertsCollection = collection(firestore, 'alerts');
    try {
      await addDocument(alertsCollection, {
        ...values,
        authorId: user.uid,
        authorName: user.displayName || user.email,
        createdAt: new Date(),
      });
      toast({
        title: t('alerts_page.add_page.toast.success_title'),
        description: t('alerts_page.add_page.toast.success_description'),
      });
      router.push('/alerts');
    } catch (error) {
      console.error('Error adding document: ', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An error occurred while saving the data.',
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-right">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('alerts_page.add_page.title')}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="max-w-sm">
                  <FormLabel>{t('alerts_page.add_page.form.type')}</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    dir={dir}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue
                          placeholder={
                            t('alerts_page.add_page.form.type_placeholder')
                          }
                        />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Alert">
                        {t('alerts_page.types.alert')}
                      </SelectItem>
                      <SelectItem value="Urgent">
                        {t('alerts_page.types.urgent')}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('alerts_page.add_page.form.title')}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={
                        t('alerts_page.add_page.form.title_placeholder')
                      }
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t('alerts_page.add_page.form.description')}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t(
                        'alerts_page.add_page.form.description_placeholder'
                      )}
                      rows={8}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t('alerts_page.add_page.form.end_date')}
                    </FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="showToDepartments"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t('alerts_page.add_page.form.show_to_departments')}
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      dir={dir}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">
                          {t('alerts_page.add_page.form.all_departments')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t('alerts_page.add_page.form.start_date')}
                    </FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="showToEmployees"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t('alerts_page.add_page.form.show_to_employees')}
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      dir={dir}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="all">
                          {t('alerts_page.add_page.form.all_employees')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="flex justify-start gap-2">
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <LoaderCircle className="me-2 size-4 animate-spin" />
              )}
              {t('alerts_page.add_page.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
