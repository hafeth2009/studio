'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  addDocumentNonBlocking,
} from '@/firebase';
import { collection } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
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
import Link from 'next/link';
import { Home, LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  measurementNumber: z.string().min(1, 'Measurement number is required'),
  name: z.string().min(1, 'Name is required'),
  city: z.string().min(1, 'City is required'),
  district: z.string().min(1, 'District is required'),
  receiptDate: z.string().min(1, 'Receipt date is required'),
  duration: z.coerce.number().int().positive('Duration must be a positive number'),
  type: z.enum(['aerial', 'ground']),
  category: z.string().min(1, 'Category is required'),
  status: z.string().min(1, 'Status is required'),
});

type FormData = z.infer<typeof formSchema>;

export default function AddMeasurementPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      measurementNumber: '',
      name: '',
      city: '',
      district: '',
      receiptDate: '',
      duration: 0,
      type: 'ground',
      category: '',
      status: '',
    },
  });

  const onSubmit = (values: FormData) => {
    if (!firestore) return;
    const projectsCollection = collection(firestore, 'projects');
    addDocumentNonBlocking(projectsCollection, {
        ...values,
        completionPercentage: 0,
        materialsPercentage: 0,
        itemsCount: 0,
    });
    toast({
        title: t('projects_page.add_page.toast.success_title'),
        description: t('projects_page.add_page.toast.success_description'),
    });
    router.push('/projects');
  };

  return (
    <div className="flex flex-col gap-6">
       <header className="flex items-center justify-between">
         <div>
            <h1 className="font-headline text-2xl font-semibold text-primary">
                {t('projects_page.add_page.title')}
            </h1>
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
                    <Link href="/projects">{t('projects_page.title')}</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbPage>{t('projects_page.add_page.breadcrumb')}</BreadcrumbPage>
                </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
      </header>

      <Card>
        <CardContent className="p-6 pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <FormField
                  control={form.control}
                  name="measurementNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.measurement_number')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('projects_page.add_page.form.measurement_number_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.name')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('projects_page.add_page.form.name_placeholder')} {...field} />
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
                      <FormLabel>{t('projects_page.add_page.form.city')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('projects_page.add_page.form.city_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="district"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.district')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('projects_page.add_page.form.district_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="receiptDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.receipt_date')}</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.duration')}</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="0" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.type')}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('projects_page.add_page.form.type_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="aerial">{t('projects_page.measurement_types.aerial')}</SelectItem>
                          <SelectItem value="ground">{t('projects_page.measurement_types.ground')}</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.category')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('projects_page.add_page.form.category_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('projects_page.add_page.form.status')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('projects_page.add_page.form.status_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  {t('projects_page.add_page.form.cancel_button')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('projects_page.add_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
