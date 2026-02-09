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
import { Home } from 'lucide-react';
import Link from 'next/link';

export default function AddEmergencyExtractPage() {
  const { t } = useLocale();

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
              <Link href="/emergency-failures/extracts">{t('nav.emergency_failures_extracts')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
           <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('emergency_failures_page.extracts.add_extract')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <h1 className="font-headline text-2xl font-semibold">
      {t('emergency_failures_page.extracts.add_extract')}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>{t('emergency_failures_page.extracts.add_extract')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
            <h2 className="text-xl font-semibold">{t('coming_soon.title')}</h2>
            <p className="max-w-md text-muted-foreground">{t('coming_soon.description')}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
