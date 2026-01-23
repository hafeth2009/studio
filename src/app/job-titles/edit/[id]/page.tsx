'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle } from 'lucide-react';
import Link from 'next/link';

type JobTitle = {
  name: string;
  description?: string;
};

const formSchema = z.object({
  name: z.string().min(1, 'Job title name is required'),
  description: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function EditJobTitlePage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const jobTitleId = params.id as string;

  const jobTitleDocRef = useMemoFirebase(
    () => (firestore && jobTitleId ? doc(firestore, 'jobTitles', jobTitleId) : null),
    [firestore, jobTitleId]
  );
  const { data: jobTitle, isLoading } = useDoc<JobTitle>(jobTitleDocRef);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
    }
  });

  useEffect(() => {
    if (jobTitle) {
      form.reset(jobTitle);
    }
  }, [jobTitle, form]);

  const onSubmit = async (values: FormData) => {
    if (!jobTitleDocRef) return;
    try {
      await setDoc(jobTitleDocRef, values, { merge: true });
      toast({
        title: t('job_titles_page.edit_page.toast.success_title'),
        description: t('job_titles_page.edit_page.toast.success_description'),
      });
      router.push('/job-titles');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('job_titles_page.edit_page.loading')}</span>
      </div>
    );
  }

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
              <Link href="/job-titles">{t('nav.job_titles')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
              <BreadcrumbPage>{t('job_titles_page.edit_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
       <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('job_titles_page.edit_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-8">
            <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('job_titles_page.add_page.form.name')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('job_titles_page.add_page.form.name_placeholder')} {...field} />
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
                      <FormLabel>{t('job_titles_page.add_page.form.description')}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={t('job_titles_page.add_page.form.description_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
          <div className="flex justify-end gap-2">
             <Button type="button" variant="outline" onClick={() => router.back()}>
                  {t('job_titles_page.add_page.form.cancel_button')}
                </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
              {t('job_titles_page.edit_page.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
      </CardContent>
      </Card>
    </div>
  );
}
