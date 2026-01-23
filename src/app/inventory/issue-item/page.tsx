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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/hooks/use-locale';
import { Home, Search } from 'lucide-react';
import Link from 'next/link';

export default function IssueItemPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('issue_item_page.title')}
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
                <Link href="/stock-movements">
                  {t('stock_movements_page.breadcrumb')}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('issue_item_page.breadcrumb')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <h2 className="text-center text-xl font-semibold">
        {t('issue_item_page.subtitle')}
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* By Measurement */}
        <Card>
          <CardHeader>
            <CardTitle>
              {t('issue_item_page.by_measurement.title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="space-y-2">
              <Label htmlFor="measurement-number">
                {t('issue_item_page.by_measurement.measurement_number')}
              </Label>
              <Input
                id="measurement-number"
                placeholder={t(
                  'issue_item_page.by_measurement.search_placeholder'
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="measurement-team">
                {t('issue_item_page.team_name')}
              </Label>
              <Select dir="rtl">
                <SelectTrigger id="measurement-team">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {/* Options go here */}
                </SelectContent>
              </Select>
            </div>
            <Button className="mt-auto w-full bg-amber-500 hover:bg-amber-600">
              <Search className="size-4" />
            </Button>
          </CardContent>
        </Card>

        {/* By Material */}
        <Card>
          <CardHeader>
            <CardTitle>{t('issue_item_page.by_material.title')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="space-y-2">
              <Label htmlFor="material-code">
                {t('issue_item_page.by_material.company_code')}
              </Label>
              <Input
                id="material-code"
                placeholder={t(
                  'issue_item_page.by_material.search_placeholder'
                )}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="material-team">
                {t('issue_item_page.team_name')}
              </Label>
              <Select dir="rtl">
                <SelectTrigger id="material-team">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {/* Options go here */}
                </SelectContent>
              </Select>
            </div>
            <Button className="mt-auto w-full bg-amber-500 hover:bg-amber-600">
              <Search className="size-4" />
            </Button>
          </CardContent>
        </Card>

        {/* By Program */}
        <Card>
          <CardHeader>
            <CardTitle>{t('issue_item_page.by_program.title')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="space-y-2">
              <Label htmlFor="program-daily">
                {t('issue_item_page.by_program.daily_program')}
              </Label>
              <Select dir="rtl">
                <SelectTrigger id="program-daily">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {/* Options go here */}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="program-team">
                {t('issue_item_page.team_name')}
              </Label>
              <Select dir="rtl">
                <SelectTrigger id="program-team">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {/* Options go here */}
                </SelectContent>
              </Select>
            </div>
            <Button className="mt-auto w-full bg-amber-500 hover:bg-amber-600">
              <Search className="size-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
