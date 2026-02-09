'use client';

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
import { Home, PlusCircle, File, Printer, LoaderCircle } from 'lucide-react';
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
  invoiceNumber?: string;
  extractDate: any;
  invoiceDate?: any;
  measurementsCount: number;
  totalAmount: number;
  discount?: number;
  amount?: number;
  tax?: number;
  status: 'riyadh_electric_admin' | 'financial_accounts' | 'paid';
  statusDate1: any;
  statusDate2: any;
  payDate: any;
};

export default function EmergencyExtractsPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();

  const extractsQuery = useMemoFirebase(() => (
    firestore ? query(collection(firestore, 'extracts'), orderBy('extractDate', 'desc')) : null
  ), [firestore]);

  const { data: extracts, isLoading } = useCollection<Extract>(extractsQuery);

  const formatDate = (date: any) => {
    if (!date) return '---';
    const d = date.seconds ? dayjs.unix(date.seconds) : dayjs(date);
    return d.format('YYYY-MM-DD');
  };

  const totalSum = React.useMemo(() => {
    if (!extracts) return '0.00';
    return extracts.reduce((sum, e) => sum + (e.totalAmount || 0), 0).toFixed(2);
  }, [extracts]);

  return (
    <div className="flex flex-col gap-6" dir={dir}>
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('nav.emergency_failures_extracts')}
        </h1>
        <div className="flex items-center gap-2">
            <Button asChild>
                <Link href="/emergency-failures/extracts/add">
                    <PlusCircle className="me-2" />
                    {t('emergency_failures_page.extracts.add_extract')}
                </Link>
            </Button>
             <Button variant="secondary">
                <File className="me-2" />
                {t('emergency_failures_page.extracts.failures_under_procedure')}
            </Button>
            <Button variant="secondary">
                <Printer className="me-2" />
                {t('emergency_failures_page.extracts.extracts_list')}
            </Button>
        </div>
      </header>

      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            <Input placeholder={t('emergency_failures_page.extracts.filters.extract_number')} className="lg:col-span-1" />
            <Input placeholder={t('emergency_failures_page.extracts.filters.work_order_number')} className="lg:col-span-1" />
            <Input type="date" className="lg:col-span-1" />
            <Input type="date" className="lg:col-span-1" />
            <Select>
              <SelectTrigger className="lg:col-span-1">
                <SelectValue placeholder={t('emergency_failures_page.extracts.filters.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="riyadh_admin">{t('extracts_page.add.form.riyadh_admin')}</SelectItem>
              </SelectContent>
            </Select>
            <Select>
                <SelectTrigger className="lg:col-span-1">
                    <SelectValue placeholder={t('emergency_failures_page.extracts.filters.sort_by')} />
                </SelectTrigger>
                 <SelectContent>
                    <SelectItem value="doc_number">{t('emergency_failures_page.extracts.filters.sort_by_doc_number')}</SelectItem>
                </SelectContent>
            </Select>
            <Select>
                <SelectTrigger className="lg:col-span-1">
                    <SelectValue placeholder={t('emergency_failures_page.extracts.filters.sort_order_newest')} />
                </SelectTrigger>
                 <SelectContent>
                    <SelectItem value="newest">{t('emergency_failures_page.extracts.filters.sort_order_newest')}</SelectItem>
                </SelectContent>
            </Select>
            <div className="flex flex-col items-center justify-center rounded-md border p-2 lg:col-span-1">
                 <span className="text-sm text-muted-foreground">{t('emergency_failures_page.extracts.filters.total')}</span>
                 <span className="font-bold">{totalSum}</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/10">
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.extract_number')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.invoice_number')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.extract_date')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.failures_count')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.amount')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.tax')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.discounts')}</TableHead>
                    <TableHead rowSpan={2} className="text-center align-middle">{t('emergency_failures_page.extracts.table.total')}</TableHead>
                    <TableHead colSpan={3} className="text-center border-b">{t('emergency_failures_page.extracts.table.status_date_duration')}</TableHead>
                </TableRow>
                <TableRow className="bg-muted/10">
                    <TableHead className="text-center">{t('extracts_page.add.form.riyadh_admin')}</TableHead>
                    <TableHead className="text-center">{t('extracts_page.add.form.financial_accounts')}</TableHead>
                    <TableHead className="text-center">{t('emergency_failures_page.extracts.table.disbursement_date')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={11} className="h-48 text-center text-muted-foreground">
                      <LoaderCircle className="mx-auto animate-spin" />
                    </TableCell>
                  </TableRow>
                ) : extracts && extracts.length > 0 ? (
                  extracts.map(extract => (
                    <TableRow key={extract.id}>
                      <TableCell>{extract.extractNumber}</TableCell>
                      <TableCell>{extract.invoiceNumber || '---'}</TableCell>
                      <TableCell>{formatDate(extract.extractDate)}</TableCell>
                      <TableCell className="text-center">{extract.measurementsCount}</TableCell>
                      <TableCell>{(extract.amount || 0).toFixed(2)}</TableCell>
                      <TableCell>{(extract.tax || 0).toFixed(2)}</TableCell>
                      <TableCell>{(extract.discount || 0).toFixed(2)}</TableCell>
                      <TableCell className="font-semibold">{extract.totalAmount.toFixed(2)}</TableCell>
                      <TableCell>{formatDate(extract.statusDate1)}</TableCell>
                      <TableCell>{formatDate(extract.statusDate2)}</TableCell>
                      <TableCell>{formatDate(extract.payDate)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={11} className="h-48 text-center text-muted-foreground">
                      {t('projects_page.no_data')}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
