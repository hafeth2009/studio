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
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/hooks/use-locale';
import { Home } from 'lucide-react';
import Link from 'next/link';

export default function ReturnToWarehousePage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="flex items-center gap-2">
                  <Home className="size-4" />
                  {t('return_to_warehouse_page.main')}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {t('return_to_warehouse_page.breadcrumb')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('return_to_warehouse_page.title')}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold">{t('return_to_warehouse_page.by_program')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full max-w-xs space-y-2">
            <label htmlFor="daily-program" className="text-sm font-medium">
              {t('return_to_warehouse_page.daily_program')}
            </label>
            <Select dir="rtl">
              <SelectTrigger id="daily-program">
                <SelectValue placeholder="" />
              </SelectTrigger>
              <SelectContent>
                {/* Options would go here */}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-sm bg-yellow-100/70 p-4 dark:bg-yellow-900/20">
        <p className="text-center text-yellow-800 dark:text-yellow-300">
          {t('return_to_warehouse_page.no_items_available')}
        </p>
      </div>
    </div>
  );
}
