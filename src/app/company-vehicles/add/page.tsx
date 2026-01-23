'use client';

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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLocale } from '@/hooks/use-locale';
import { Home, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function AddVehiclePage() {
  const { t } = useLocale();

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
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="order-2 flex flex-col items-center gap-6 md:order-1">
                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                    <ImageIcon className="size-16 text-muted-foreground" />
                </div>
                <Button>{t('company_vehicles_page.add_page.form.choose_photo')}</Button>
                
                <div className="w-full max-w-xs space-y-2">
                    <Label htmlFor="color">{t('company_vehicles_page.add_page.form.color')}</Label>
                    <Input id="color" placeholder={t('company_vehicles_page.add_page.form.color')} />
                </div>
                 <div className="w-full max-w-xs space-y-2">
                    <Label htmlFor="vehicle-type">{t('company_vehicles_page.add_page.form.vehicle_type')}</Label>
                    <Input id="vehicle-type" placeholder={t('company_vehicles_page.add_page.form.vehicle_type')} />
                </div>
                 <div className="w-full max-w-xs space-y-2">
                    <Label htmlFor="registration">{t('company_vehicles_page.add_page.form.registration')}</Label>
                    <Input id="registration" placeholder={t('company_vehicles_page.add_page.form.registration')} />
                </div>
            </div>
            <div className="md:col-span-2 md:order-2">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="vehicle-code">{t('company_vehicles_page.add_page.form.vehicle_code')}</Label>
                  <Input id="vehicle-code" placeholder={t('company_vehicles_page.add_page.form.vehicle_code')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plate-number">{t('company_vehicles_page.add_page.form.plate_number')}</Label>
                  <Input id="plate-number" placeholder={t('company_vehicles_page.add_page.form.plate_number')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicle-status">{t('company_vehicles_page.add_page.form.vehicle_status')}</Label>
                  <Input id="vehicle-status" placeholder={t('company_vehicles_page.add_page.form.vehicle_status')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brand">{t('company_vehicles_page.add_page.form.brand')}</Label>
                  <Input id="brand" placeholder={t('company_vehicles_page.add_page.form.brand')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">{t('company_vehicles_page.add_page.form.model')}</Label>
                  <Input id="model" placeholder={t('company_vehicles_page.add_page.form.model')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">{t('company_vehicles_page.add_page.form.description')}</Label>
                  <Input id="description" placeholder={t('company_vehicles_page.add_page.form.description')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="manufacturing-year">{t('company_vehicles_page.add_page.form.manufacturing_year')}</Label>
                  <Input id="manufacturing-year" placeholder={t('company_vehicles_page.add_page.form.manufacturing_year')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end-date">{t('company_vehicles_page.add_page.form.end_date')}</Label>
                  <Input id="end-date" type="date" placeholder={t('company_vehicles_page.add_page.form.end_date')} />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="serial-number">{t('company_vehicles_page.add_page.form.serial_number')}</Label>
                  <Input id="serial-number" placeholder={t('company_vehicles_page.add_page.form.serial_number')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inspection-cert-number">{t('company_vehicles_page.add_page.form.inspection_cert_number')}</Label>
                  <Input id="inspection-cert-number" placeholder={t('company_vehicles_page.add_page.form.inspection_cert_number')} />
                </div>
                 <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="chassis-number">{t('company_vehicles_page.add_page.form.chassis_number')}</Label>
                  <Input id="chassis-number" placeholder={t('company_vehicles_page.add_page.form.chassis_number')} />
                </div>
              </div>
            </div>
            
          </div>
          <div className="mt-8 flex justify-end">
            <Button>{t('company_vehicles_page.add_page.form.save_button')}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
