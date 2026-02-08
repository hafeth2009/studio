'use client';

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
import { useLocale } from '@/hooks/use-locale';
import { Home, Search } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function ReportsPage() {
  const { t, dir } = useLocale();
  const currentYear = new Date().getFullYear();
  const years = Array.from(new Array(10), (val, index) => currentYear - index);
  const months = Array.from(new Array(12), (val, index) => String(index + 1).padStart(2, '0'));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('reports_page.title')}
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
              <BreadcrumbPage>{t('nav.reports')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {/* Monthly Business Value Report */}
        <Card>
          <CardHeader>
            <CardTitle>{t('reports_page.monthly_business_value.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-2" dir={dir}>
              <Select defaultValue={months[new Date().getMonth()]}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map(month => (
                    <SelectItem key={month} value={month}>{month}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select defaultValue={String(currentYear)}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select defaultValue="days">
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="days">{t('reports_page.filters.days')}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Search />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Annual Report */}
        <Card>
          <CardHeader>
            <CardTitle>{t('reports_page.annual_report.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-2" dir={dir}>
               <Select defaultValue={String(currentYear)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Search />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Measurements Report by Date Range */}
        <Card>
          <CardHeader>
            <CardTitle>{t('reports_page.measurements_by_date.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-2" dir={dir}>
              <Input type="date" placeholder={t('reports_page.filters.from_date')} className="w-fit" />
              <Input type="date" placeholder={t('reports_page.filters.to_date')} className="w-fit" />
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder={t('reports_page.filters.measurements')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('reports_page.filters.measurements')}</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder={t('reports_page.filters.received')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('reports_page.filters.received')}</SelectItem>
                </SelectContent>
              </Select>
               <Button variant="outline" size="icon">
                <Search />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Work by Team Report */}
        <Card>
          <CardHeader>
            <CardTitle>{t('reports_page.monthly_work_by_team.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-2" dir={dir}>
              <Select defaultValue={months[new Date().getMonth()]}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {months.map(month => (
                    <SelectItem key={month} value={month}>{month}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
               <Select defaultValue={String(currentYear)}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {years.map(year => (
                    <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select defaultValue="admin">
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="admin">{t('reports_page.filters.admin_team')}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Search />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
