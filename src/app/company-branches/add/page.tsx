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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Home, LoaderCircle } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  name: z.string().min(1, 'Branch name is required'),
  city: z.string().min(1, 'City is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function AddCompanyBranchPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      city: '',
    },
  });

  const onSubmit = (values: FormData) => {
    if (!firestore) return;
    const branchesCollection = collection(firestore, 'branches');
    addDocumentNonBlocking(branchesCollection, values);
    toast({
      title: t('company_branches_page.add_page.toast.success_title'),
      description: t('company_branches_page.add_page.toast.success_description'),
    });
    router.push('/company-branches');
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
              <Link href="/company-branches">
                {t('nav.company_branches')}
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('company_branches_page.add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('company_branches_page.add_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid max-w-lg gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('company_branches_page.add_page.form.branch_name')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('company_branches_page.add_page.form.branch_name_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('company_branches_page.add_page.form.city')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('company_branches_page.add_page.form.city_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => router.back()}>
                    {t('company_branches_page.add_page.form.cancel_button')}
                  </Button>
                  <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                    {t('company_branches_page.add_page.form.save_button')}
                  </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
