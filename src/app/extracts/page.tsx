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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import { File, FilePlus, Home, List, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  WithId,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import dayjs from 'dayjs';
import React from 'react';

export type Extract = {
  extractNumber: string;
  extractDate: any; // Can be Firestore Timestamp
  measurementsCount: number;
  totalAmount: number;
  status: 'riyadh_electric_admin' | 'financial_accounts' | 'paid';
  statusDate1: any;
  statusDate2: any;
  payDate: any;
};


export default function ExtractsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();

  const extractsQuery = useMemoFirebase(() => (
    firestore ? query(collection(firestore, 'extracts'), orderBy('extractDate', 'desc')) : null
  ), [firestore]);

  const { data: extracts, isLoading } = useCollection<Extract>(extractsQuery);

  const formatDate = (date: any) => {
    if (!date) return '---';
    const d = date.seconds ? dayjs.unix(date.seconds) : dayjs(date);
    return d.format('YYYY-MM-DD');
  }

  const getStatusDuration = (extract: WithId<Extract>): string => {
    if (!extract.statusDate1) return '---';
    const startDate = dayjs(extract.statusDate1.toDate());
    const endDate = extract.payDate ? dayjs(extract.payDate.toDate()) : dayjs();
    const diff = endDate.diff(startDate, 'day');
    return `${diff} ${t('projects_page.view_page.days')}`;
  }
  
  const statusTranslations: Record<string, string> = {
    riyadh_electric_admin: t('extracts_page.add.form.riyadh_admin'),
    financial_accounts: t('extracts_page.add.form.financial_accounts'),
    paid: t('extracts_page.add.form.paid'),
  };

  const totalAmountSum = React.useMemo(() => {
    if (!extracts) return '0.00';
    return extracts.reduce((sum, e) => sum + (e.totalAmount || 0), 0).toFixed(2);
  }, [extracts]);


  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('extracts_page.title')}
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
              <BreadcrumbPage>{t('nav.extracts')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex items-center gap-2">
        <Button asChild className="bg-green-600 hover:bg-green-700 text-white">
          <Link href="/extracts/add">
            <FilePlus className="me-2" />
            {t('extracts_page.add_button')}
          </Link>
        </Button>
        <Button variant="secondary">
          <File className="me-2" />
          {t('extracts_page.under_procedure_button')}
        </Button>
        <Button variant="secondary">
          <List className="me-2" />
          {t('extracts_page.list_button')}
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            <Input placeholder={t('extracts_page.filters.extract_number')} />
            <Input placeholder={t('extracts_page.filters.measurement_number')} />
            <Input type="date" placeholder={t('extracts_page.filters.extract_date')} />
            <Input type="date" placeholder={t('extracts_page.filters.status_date')} />
            <Input placeholder={t('extracts_page.filters.status')} />
            <div className="grid grid-cols-2 gap-2">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder={t('extracts_page.filters.sort_by')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="doc_number">{t('extracts_page.filters.sort_by_doc_number')}</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="newest">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">{t('extracts_page.filters.sort_by_newest')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Input placeholder={`${t('extracts_page.filters.total')}: ${totalAmountSum}`} readOnly />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('extracts_page.table.extract_number')}</TableHead>
                <TableHead>{t('extracts_page.table.extract_date')}</TableHead>
                <TableHead>{t('extracts_page.table.measurements_count')}</TableHead>
                <TableHead>{t('extracts_page.table.amount')}</TableHead>
                <TableHead>{t('extracts_page.table.extract_status')}</TableHead>
                <TableHead>{t('extracts_page.table.status_date_duration')}</TableHead>
                <TableHead>{t('extracts_page.table.financial_accounts')}</TableHead>
                <TableHead>{t('extracts_page.table.disbursement_date')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={8} className="h-48 text-center text-muted-foreground">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : extracts && extracts.length > 0 ? (
                 extracts.map(extract => (
                  <TableRow key={extract.id}>
                    <TableCell className="font-medium">{extract.extractNumber}</TableCell>
                    <TableCell>{formatDate(extract.extractDate)}</TableCell>
                    <TableCell>{extract.measurementsCount}</TableCell>
                    <TableCell>{extract.totalAmount.toFixed(2)}</TableCell>
                    <TableCell>{statusTranslations[extract.status] || extract.status}</TableCell>
                    <TableCell>{getStatusDuration(extract)}</TableCell>
                    <TableCell>{formatDate(extract.statusDate2)}</TableCell>
                    <TableCell>{formatDate(extract.payDate)}</TableCell>
                  </TableRow>
                 ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="h-48 text-center text-muted-foreground">
                    {t('projects_page.no_data')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

    