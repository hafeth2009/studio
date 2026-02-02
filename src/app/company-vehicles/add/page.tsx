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
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Home, ImageIcon, LoaderCircle } from 'lucide-react';
import Link from 'next/link';

const formSchema = z.object({
  vehicleCode: z.string().min(1, 'Vehicle code is required'),
  plateNumber: z.string().optional(),
  vehicleStatus: z.string().optional(),
  brand: z.string().optional(),
  model: z.string().optional(),
  description: z.string().min(1, 'Description is required'),
  manufacturingYear: z.string().optional(),
  endDate: z.string().optional(),
  serialNumber: z.string().optional(),
  inspectionCertNumber: z.string().optional(),
  chassisNumber: z.string().optional(),
  color: z.string().optional(),
  vehicleType: z.string().optional(),
  registration: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function AddVehiclePage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      vehicleCode: '',
      description: '',
    },
  });

  const onSubmit = (values: FormData) => {
    if (!firestore) return;
    const vehiclesCollection = collection(firestore, 'vehicles');
    addDocumentNonBlocking(vehiclesCollection, values);
    toast({
      title: t('company_vehicles_page.add_page.toast.success_title'),
      description: t('company_vehicles_page.add_page.toast.success_description'),
    });
    router.push('/company-vehicles');
  };

  return (
    <div className="flex flex-col gap-6">
      <header>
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
                <Link href="/company-vehicles">
                  {t('nav.company_vehicles')}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {t('company_vehicles_page.add_page.breadcrumb')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('company_vehicles_page.add_page.title')}
      </h1>

      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <div className="order-2 flex flex-col items-center gap-6 md:order-1">
                    <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                        <ImageIcon className="size-16 text-muted-foreground" />
                    </div>
                    <Button type="button">{t('company_vehicles_page.add_page.form.choose_photo')}</Button>
                    
                    <FormField control={form.control} name="color" render={({ field }) => (
                      <FormItem className="w-full max-w-xs">
                        <FormLabel>{t('company_vehicles_page.add_page.form.color')}</FormLabel>
                        <FormControl><Input {...field} /></FormControl><FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="vehicleType" render={({ field }) => (
                      <FormItem className="w-full max-w-xs">
                        <FormLabel>{t('company_vehicles_page.add_page.form.vehicle_type')}</FormLabel>
                        <FormControl><Input {...field} /></FormControl><FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="registration" render={({ field }) => (
                      <FormItem className="w-full max-w-xs">
                        <FormLabel>{t('company_vehicles_page.add_page.form.registration')}</FormLabel>
                        <FormControl><Input {...field} /></FormControl><FormMessage />
                      </FormItem>
                    )} />
                </div>
                <div className="md:col-span-2 md:order-2">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FormField control={form.control} name="vehicleCode" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.vehicle_code')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="plateNumber" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.plate_number')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="vehicleStatus" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.vehicle_status')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="brand" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.brand')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="model" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.model')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="description" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.description')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="manufacturingYear" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.manufacturing_year')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="endDate" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.end_date')}</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="serialNumber" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.serial_number')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="inspectionCertNumber" render={({ field }) => (
                      <FormItem><FormLabel>{t('company_vehicles_page.add_page.form.inspection_cert_number')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={form.control} name="chassisNumber" render={({ field }) => (
                      <FormItem className="sm:col-span-2"><FormLabel>{t('company_vehicles_page.add_page.form.chassis_number')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>{t('edit_page.form.cancel_button')}</Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('company_vehicles_page.add_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
