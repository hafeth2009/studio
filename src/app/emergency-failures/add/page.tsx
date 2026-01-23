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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/hooks/use-locale';
import { Home } from 'lucide-react';
import Link from 'next/link';

export default function AddEmergencyFailurePage() {
  const { t } = useLocale();

  const teams = [
    { id: 'admin', label: t('emergency_failures_page.add_failure.team_admin') },
    { id: 'ground_admin', label: t('emergency_failures_page.add_failure.team_ground_admin') },
    { id: 'ground', label: t('emergency_failures_page.add_failure.team_ground') },
    { id: 'aerial', label: t('emergency_failures_page.add_failure.team_aerial') },
    { id: 'tech', label: 'فني' },
    { id: 'eng', label: 'مهندس' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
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
                <Link href="/emergency-failures">
                  {t('emergency_failures_page.breadcrumb')}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {t('emergency_failures_page.add_failure.title')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <h1 className="font-headline text-2xl font-semibold">
        {t('emergency_failures_page.add_failure.title')}
      </h1>

      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label htmlFor="contract-name">
                  {t('emergency_failures_page.add_failure.contract_name')}
                </Label>
                <Select dir="rtl" defaultValue="riyadh-1">
                  <SelectTrigger id="contract-name">
                    <SelectValue placeholder={t('emergency_failures_page.add_failure.contract_placeholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="riyadh-1">
                      {t('emergency_failures_page.add_failure.riyadh_contract')}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('emergency_failures_page.add_failure.measurement_type')}</Label>
                <div className="flex gap-2">
                  <Select dir="rtl" defaultValue="aerial">
                    <SelectTrigger>
                      <SelectValue placeholder={t('emergency_failures_page.add_failure.measurement_type')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aerial">{t('emergency_failures_page.add_failure.measurement_type_aerial')}</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select dir="rtl" defaultValue="cat">
                     <SelectTrigger className='w-32'>
                      <SelectValue placeholder={t('emergency_failures_page.add_failure.measurement_type_category')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="cat">{t('emergency_failures_page.add_failure.measurement_type_category')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="failure-number">{t('emergency_failures_page.add_failure.failure_number')}</Label>
                <Input id="failure-number" placeholder={t('emergency_failures_page.add_failure.failure_number_placeholder')} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="failure-date">{t('emergency_failures_page.add_failure.failure_date')}</Label>
                <Input id="failure-date" type="date" placeholder={t('emergency_failures_page.add_failure.failure_date_placeholder')} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="warehouse">{t('emergency_failures_page.add_failure.warehouse')}</Label>
                     <Select dir="rtl" defaultValue="none">
                        <SelectTrigger id="warehouse">
                            <SelectValue placeholder={t('emergency_failures_page.add_failure.warehouse')} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="none">{t('emergency_failures_page.add_failure.warehouse_none')}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="work-order-number">{t('emergency_failures_page.add_failure.work_order_number')}</Label>
                    <Input id="work-order-number" placeholder={t('emergency_failures_page.add_failure.work_order_number_placeholder')} />
                </div>
                 <div className="space-y-2">
                    <Label>{t('emergency_failures_page.add_failure.team')}</Label>
                    <ScrollArea className="h-36 w-full rounded-md border">
                         <RadioGroup className="p-4">
                            {teams.map((team) => (
                                <div key={team.id} className="flex items-center space-x-2 rtl:space-x-reverse">
                                    <RadioGroupItem value={team.id} id={`team-${team.id}`} />
                                    <Label htmlFor={`team-${team.id}`} className='flex-1'>{team.label}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </ScrollArea>
                </div>
            </div>

          </div>
            <div className="mt-8 flex justify-end">
                <Button>{t('emergency_failures_page.add_failure.save_button')}</Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
