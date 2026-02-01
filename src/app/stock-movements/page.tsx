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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle, Printer } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

// This data structure matches the 'Project'/'Measurement' entity
export type StockMeasurement = {
  measurementNumber: string;
  name: string;
  district: string;
  receiptDate: string;
  duration: number;
  itemsCount: number;
};

export default function StockMovementsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const projectsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'projects'), orderBy('receiptDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: projects, isLoading } = useCollection<StockMeasurement>(projectsQuery);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('stock_movements_page.title')}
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
              <BreadcrumbPage>
                {t('stock_movements_page.breadcrumb')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>
            {t('stock_movements_page.company_returns')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
            <div className="flex items-center gap-4 rounded-md border p-2 md:col-span-1">
              <span className="whitespace-nowrap text-sm font-medium">
                {t('stock_movements_page.measurements_count')}
              </span>
              <span className="font-bold">{projects?.length || 0}</span>
            </div>
            <div className="flex items-center justify-end gap-2 md:col-span-2">
              <Button variant="ghost" size="icon">
                <Printer />
                <span className="sr-only">{t('stock_movements_page.print')}</span>
              </Button>
              <div className="w-full max-w-xs">
                <Input placeholder={t('stock_movements_page.search')} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16 text-center">{t('stock_movements_page.table.serial')}</TableHead>
                <TableHead>{t('stock_movements_page.table.measurement_number')}</TableHead>
                <TableHead>{t('stock_movements_page.table.name')}</TableHead>
                <TableHead>{t('stock_movements_page.table.district')}</TableHead>
                <TableHead>{t('stock_movements_page.table.receipt_date')}</TableHead>
                <TableHead>{t('stock_movements_page.table.duration')}</TableHead>
                <TableHead>{t('stock_movements_page.table.quantity')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      <span>{t('projects_page.loading')}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : projects && projects.length > 0 ? (
                projects.map((item, index) => (
                <TableRow key={item.id}>
                   <TableCell className="text-center">{index + 1}</TableCell>
                  <TableCell>
                    <Link href="#" className="font-medium text-primary hover:underline">
                      {item.measurementNumber}
                    </Link>
                  </TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.district}</TableCell>
                  <TableCell>{item.receiptDate}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="destructive">{item.duration}</Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge className="bg-green-600 text-white hover:bg-green-700">
                      {item.itemsCount}
                    </Badge>
                  </TableCell>
                </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-60 text-center text-muted-foreground"
                  >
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
