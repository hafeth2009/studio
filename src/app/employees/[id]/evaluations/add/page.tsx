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
import { useParams } from 'next/navigation';

export default function AddEmployeeEvaluationPage() {
  const { t } = useLocale();
  const params = useParams();
  const employeeId = params.id;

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
                <Link href="/employees">{t('nav.employees')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
           <BreadcrumbItem>
            <BreadcrumbLink asChild>
                <Link href={`/employees/view/${employeeId}`}>{t('user_menu.profile')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('evaluations_page.add_evaluation')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <h1 className="font-headline text-2xl font-semibold">
        {t('evaluations_page.add_evaluation')}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>{t('evaluations_page.add_evaluation')}</CardTitle>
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
