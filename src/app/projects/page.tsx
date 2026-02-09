'use client';
import {
  useFirestore,
  useCollection,
  WithId,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
  Home,
  PlusCircle,
  Printer,
  LoaderCircle,
  MoreHorizontal,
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
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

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
  const { t, dir } = useLocale();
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
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
            <h1 className="font-headline text-2xl font-semibold text-primary">
            {t('projects_page.title')}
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
                        <BreadcrumbPage>{t('projects_page.title')}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Printer className="me-2" />
            {t('projects_page.print_button')}
          </Button>
          <Button asChild className="bg-green-600 hover:bg-green-700 text-white">
            <Link href="/projects/add">
              <PlusCircle className="me-2" />
              {t('projects_page.add_button')}
            </Link>
          </Button>
        </div>
      </header>
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7">
            <Input placeholder={t('projects_page.filters.measurement_number')} />
            <Input placeholder={t('projects_page.filters.item')} />
            <Input placeholder={t('projects_page.filters.categories')} />
            <Input type="date" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.measurement_type')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('projects_page.filters.all')}</SelectItem>
              </SelectContent>
            </Select>

            <Input placeholder={t('projects_page.filters.city')} />
            <Input placeholder={t('projects_page.filters.district')} />

            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.separation_status')} />
              </SelectTrigger>
               <SelectContent>
                <SelectItem value="all">{t('projects_page.filters.all')}</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="under_execution">
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under_execution">{t('projects_page.filters.under_execution')}</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.contract')} />
              </SelectTrigger>
               <SelectContent>
                <SelectItem value="all">{t('projects_page.filters.all')}</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.smart_meters')} />
              </SelectTrigger>
               <SelectContent>
                <SelectItem value="all">{t('projects_page.filters.all')}</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('projects_page.filters.current_release')} />
              </SelectTrigger>
               <SelectContent>
                <SelectItem value="all">{t('projects_page.filters.all')}</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex col-span-full items-center justify-end gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm text-muted-foreground md:col-span-1">
              <span>{t('projects_page.filters.measurements_count')}:</span>
              <span className="font-bold text-foreground">{measurements?.length || 0}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table dir={dir}>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox aria-label={t('projects_page.table.select_all')} />
                </TableHead>
                <TableHead>{t('projects_page.table.measurement_number')}</TableHead>
                <TableHead>{t('projects_page.table.name')}</TableHead>
                <TableHead>{t('projects_page.table.city')}</TableHead>
                <TableHead>{t('projects_page.table.district')}</TableHead>
                <TableHead>{t('projects_page.table.receipt_date')}</TableHead>
                <TableHead>{t('projects_page.table.duration')}</TableHead>
                <TableHead>{t('projects_page.table.measurement_type')}</TableHead>
                <TableHead>{t('projects_page.table.status')}</TableHead>
                <TableHead>{t('projects_page.table.completion_percentage')}</TableHead>
                <TableHead>{t('projects_page.table.materials_percentage')}</TableHead>
                <TableHead>{t('projects_page.table.items')}</TableHead>
                <TableHead className="text-center">{t('projects_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={13} className="h-60 text-center text-muted-foreground">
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
                      <Link href={`/projects/view/${measurement.id}`} className="font-medium text-primary hover:underline">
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
                    <TableCell>{t(`projects_page.measurement_types.${measurement.type}`)}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{measurement.category}</span>
                        <span className="text-muted-foreground">{measurement.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <ProgressCircle percentage={measurement.completionPercentage} variant="completion" />
                    </TableCell>
                    <TableCell>
                      <ProgressCircle percentage={measurement.materialsPercentage} variant="materials" />
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-yellow-100 text-yellow-800">{measurement.itemsCount}</Badge>
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center justify-center gap-1">
                        <Button asChild variant="ghost" size="icon" title={t('projects_page.view_page.title')}>
                            <Link href={`/projects/view/${measurement.id}`}>
                                <Eye className="size-4" />
                            </Link>
                        </Button>
                        <Button asChild variant="ghost" size="icon" title={t('projects_page.edit_page.title')}>
                            <Link href={`/projects/edit/${measurement.id}`}>
                                <FilePen className="size-4" />
                            </Link>
                        </Button>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                            <MoreHorizontal className="size-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                                <Hammer className="me-2" /> {t('projects_page.table.actions_construction')}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <FileClock className="me-2" /> {t('projects_page.table.actions_timeline')}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Printer className="me-2" /> {t('projects_page.table.actions_print')}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <CalendarDays className="me-2" /> {t('projects_page.table.actions_program')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={13} className="h-60 text-center text-muted-foreground">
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
