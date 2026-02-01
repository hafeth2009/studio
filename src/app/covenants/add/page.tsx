'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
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
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Home, LoaderCircle } from 'lucide-react';

const formSchema = z.object({
  code: z.string().min(1, 'Code is required'),
  name: z.string().min(1, 'Name is required'),
  quantity: z.coerce.number().min(0, 'Quantity cannot be negative'),
  unit: z.string().min(1, 'Unit is required'),
  price: z.coerce.number().min(0, 'Price cannot be negative'),
});

type FormData = z.infer<typeof formSchema>;

export default function AddCovenantPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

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

  const onSubmit = (values: FormData) => {
    if (!firestore) return;
    const covenantsCollection = collection(firestore, 'covenants');
    addDocumentNonBlocking(covenantsCollection, values);
    toast({
      title: t('covenants_page.add_page.toast.success_title'),
      description: t('covenants_page.add_page.toast.success_description'),
    });
    router.push('/covenants');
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
              <Link href="/covenants">{t('nav.covenants_properties')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('covenants_page.add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('covenants_page.add_page.title')}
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
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <LoaderCircle className="me-2 size-4 animate-spin" />
              )}
              {t('covenants_page.add_page.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
