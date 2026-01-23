'use client';
import {
  useFirestore,
  useCollection,
  WithId,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  CalendarDays,
  Eye,
  FileClock,
  FilePen,
  Hammer,
  PlusCircle,
  Printer,
  LoaderCircle,
} from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';
import { ProgressCircle } from '@/components/ui/progress-circle';

export type Measurement = {
  measurementNumber: string;
  name: string;
  city: string;
  district: string;
  receiptDate: string;
  duration: number;
  type: 'aerial' | 'ground';
  category: string;
  status: string;
  completionPercentage: number;
  materialsPercentage: number;
  itemsCount: number;
};

export default function MeasurementsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const measurementsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'projects'), orderBy('receiptDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: measurements, isLoading } = useCollection<Measurement>(
    measurementsQuery
  );

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('projects_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Printer className="me-2" />
            {t('projects_page.print_button')}
          </Button>
          <Button asChild>
            <Link href="/projects/add">
              <PlusCircle className="me-2" />
              {t('projects_page.add_button')}
            </Link>
          </Button>
        </div>
      </header>
      <Card>
        <CardHeader className="border-b p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            <Input
              placeholder={t('projects_page.filters.measurement_number')}
            />
            <Input placeholder={t('projects_page.filters.item')} />
            <Input placeholder={t('projects_page.filters.categories')} />
            <Input type="date" />
            <div className="grid grid-cols-3 gap-2 xl:col-span-3">
              <Select>
                <SelectTrigger>
                  <SelectValue
                    placeholder={t('projects_page.filters.measurement_type')}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t('projects_page.filters.all')}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder={t('projects_page.filters.all')} />
                </SelectTrigger>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder={t('projects_page.filters.all')} />
                </SelectTrigger>
              </Select>
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.city')} />
              </SelectTrigger>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('projects_page.filters.district')}
                />
              </SelectTrigger>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('projects_page.filters.separation_status')}
                />
              </SelectTrigger>
            </Select>
            <Select defaultValue="under_execution">
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under_execution">
                  {t('projects_page.filters.under_execution')}
                </SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('projects_page.filters.contract')}
                />
              </SelectTrigger>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('projects_page.filters.smart_meters')}
                />
              </SelectTrigger>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('projects_page.filters.current_release')}
                />
              </SelectTrigger>
            </Select>
            <div className="flex items-center gap-2 rounded-md border border-input bg-transparent px-3 text-sm text-muted-foreground">
              <span>{t('projects_page.filters.measurements_count')}:</span>
              <span className="font-bold text-foreground">
                {measurements?.length || 0}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    aria-label={t('projects_page.table.select_all')}
                  />
                </TableHead>
                <TableHead>
                  {t('projects_page.table.measurement_number')}
                </TableHead>
                <TableHead>{t('projects_page.table.name')}</TableHead>
                <TableHead>{t('projects_page.table.city')}</TableHead>
                <TableHead>{t('projects_page.table.district')}</TableHead>
                <TableHead>{t('projects_page.table.receipt_date')}</TableHead>
                <TableHead>{t('projects_page.table.duration')}</TableHead>
                <TableHead>
                  {t('projects_page.table.measurement_type')}
                </TableHead>
                <TableHead>{t('projects_page.table.status')}</TableHead>
                <TableHead>
                  {t('projects_page.table.completion_percentage')}
                </TableHead>
                <TableHead>
                  {t('projects_page.table.materials_percentage')}
                </TableHead>
                <TableHead>{t('projects_page.table.items')}</TableHead>
                <TableHead className="text-center">
                  {t('projects_page.table.notes')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={13}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      <span>{t('projects_page.loading')}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : measurements && measurements.length > 0 ? (
                measurements.map((measurement: WithId<Measurement>) => (
                  <TableRow key={measurement.id}>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <Link
                        href="#"
                        className="font-medium text-primary hover:underline"
                      >
                        {measurement.measurementNumber}
                      </Link>
                    </TableCell>
                    <TableCell>{measurement.name}</TableCell>
                    <TableCell>{measurement.city}</TableCell>
                    <TableCell>{measurement.district}</TableCell>
                    <TableCell>{measurement.receiptDate}</TableCell>
                    <TableCell>
                      <Badge variant="destructive">{measurement.duration}</Badge>
                    </TableCell>
                    <TableCell>
                      {t(`projects_page.measurement_types.${measurement.type}`)}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{measurement.category}</span>
                        <span className="text-muted-foreground">
                          {measurement.status}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <ProgressCircle
                        percentage={measurement.completionPercentage}
                        variant="completion"
                      />
                    </TableCell>
                    <TableCell>
                      <ProgressCircle
                        percentage={measurement.materialsPercentage}
                        variant="materials"
                      />
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{measurement.itemsCount}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-1">
                        <Button variant="ghost" size="icon">
                          <Hammer className="text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <FilePen className="text-green-500" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <FileClock className="text-purple-500" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Printer />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Eye />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <CalendarDays />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={13}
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
