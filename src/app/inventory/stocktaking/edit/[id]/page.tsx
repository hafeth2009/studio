'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import dayjs from 'dayjs';

const formSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  date: z.string().min(1, 'Date is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function EditStocktakePage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const id = params.id as string;

  const docRef = useMemoFirebase(
    () => (firestore && id ? doc(firestore, 'stocktakes', id) : null),
    [firestore, id]
  );
  const { data, isLoading } = useDoc<FormData>(docRef);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      date: '',
    }
  });

  useEffect(() => {
    if (data) {
        const stocktakeData = data as { date: string | { toDate: () => Date } };
        let formattedDate = '';
        if (typeof stocktakeData.date === 'string') {
            formattedDate = dayjs(stocktakeData.date).format('YYYY-MM-DD');
        } else if (stocktakeData.date && typeof stocktakeData.date.toDate === 'function') {
            formattedDate = dayjs(stocktakeData.date.toDate()).format('YYYY-MM-DD');
        }

      form.reset({
        ...data,
        date: formattedDate,
      });
    }
  }, [data, form]);

  const onSubmit = (values: FormData) => {
    if (!docRef) return;
    setDocumentNonBlocking(docRef, { ...values, date: new Date(values.date) }, { merge: true });
    toast({
      title: t('stocktaking_page.edit_page.toast.success_title'),
      description: t('stocktaking_page.edit_page.toast.success_description'),
    });
    router.push('/inventory/stocktaking');
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('stocktaking_page.edit_page.loading')}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/inventory/stocktaking">{t('nav.stocktaking')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('stocktaking_page.edit_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('stocktaking_page.edit_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-lg space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('stocktaking_page.add_page.form.title')}</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('stocktaking_page.add_page.form.date')}</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  {t('stocktaking_page.add_page.form.cancel_button')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('stocktaking_page.edit_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
