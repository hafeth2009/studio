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

const formSchema = z.object({
  code: z.string().min(1, 'Code is required'),
  name: z.string().min(1, 'Name is required'),
  quantity: z.coerce.number().min(0, 'Quantity cannot be negative'),
  unit: z.string().min(1, 'Unit is required'),
  price: z.coerce.number().min(0, 'Price cannot be negative'),
});

type FormData = z.infer<typeof formSchema>;

export default function EditCovenantPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const id = params.id as string;

  const docRef = useMemoFirebase(
    () => (firestore && id ? doc(firestore, 'covenants', id) : null),
    [firestore, id]
  );
  const { data, isLoading } = useDoc<FormData>(docRef);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
      name: '',
      quantity: 0,
      unit: '',
      price: 0,
    },
  });

  useEffect(() => {
    if (data) {
      form.reset(data);
    }
  }, [data, form]);

  const onSubmit = (values: FormData) => {
    if (!docRef) return;
    setDocumentNonBlocking(docRef, values, { merge: true });
    toast({
      title: t('covenants_page.edit_page.toast.success_title'),
      description: t('covenants_page.edit_page.toast.success_description'),
    });
    router.push('/covenants');
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('covenants_page.edit_page.loading')}</span>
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
              <Link href="/covenants">{t('nav.covenants_properties')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('covenants_page.edit_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('covenants_page.edit_page.title')}
      </h1>
      <hr/>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-lg space-y-6">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem className="grid grid-cols-3 items-center gap-4">
                <FormLabel className="text-right">{t('covenants_page.add_page.form.code')}</FormLabel>
                <div className="col-span-2">
                  <FormControl>
                    <Input placeholder={t('covenants_page.add_page.form.code')} {...field} />
                  </FormControl>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="grid grid-cols-3 items-center gap-4">
                <FormLabel className="text-right">{t('covenants_page.add_page.form.name')}</FormLabel>
                <div className="col-span-2">
                  <FormControl>
                    <Input placeholder={t('covenants_page.add_page.form.name')} {...field} />
                  </FormControl>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem className="grid grid-cols-3 items-center gap-4">
                <FormLabel className="text-right">{t('covenants_page.add_page.form.quantity')}</FormLabel>
                <div className="col-span-2">
                  <FormControl>
                    <Input type="number" placeholder={t('covenants_page.add_page.form.quantity')} {...field} />
                  </FormControl>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem className="grid grid-cols-3 items-center gap-4">
                <FormLabel className="text-right">{t('covenants_page.add_page.form.unit')}</FormLabel>
                <div className="col-span-2">
                  <FormControl>
                    <Input placeholder={t('covenants_page.add_page.form.unit')} {...field} />
                  </FormControl>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem className="grid grid-cols-3 items-center gap-4">
                <FormLabel className="text-right">{t('covenants_page.add_page.form.price')}</FormLabel>
                <div className="col-span-2">
                  <FormControl>
                    <Input type="number" step="0.01" placeholder={t('covenants_page.add_page.form.price')} {...field} />
                  </FormControl>
                  <FormMessage />
                </div>
              </FormItem>
            )}
          />
          <div className="flex justify-start pt-4">
             <Button type="button" variant="outline" onClick={() => router.back()} className="me-2">
                {t('edit_page.form.cancel_button')}
              </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <LoaderCircle className="me-2 size-4 animate-spin" />
              )}
              {t('edit_page.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
