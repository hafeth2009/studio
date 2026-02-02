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
} from '@/components/ui/card';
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
import {
  Eye,
  FilePen,
  Home,
  Pin,
  PlusCircle,
  Printer,
  Trash2,
  LoaderCircle,
} from 'lucide-react';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { ProgressCircle } from '@/components/ui/progress-circle';
import {
  useFirestore,
  useCollection,
  WithId,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

export type EmergencyFailure = {
  failureNumber: string;
  workOrderNumber?: string;
  failureDate: string;
  failureType: string;
  category: string;
  status: string;
  completionPercentage?: number;
  materialsPercentage?: number;
  itemsCount: number;
};


export default function EmergencyFailuresPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const failuresQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'emergencyFailures'), orderBy('failureDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: emergencyFailures, isLoading } = useCollection<EmergencyFailure>(failuresQuery);


  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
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
                {t('emergency_failures_page.breadcrumb')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('emergency_failures_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Printer className="me-2" />
            {t('emergency_failures_page.print_button')}
          </Button>
          <Button asChild>
            <Link href="/emergency-failures/add">
                <PlusCircle className="me-2" />
                {t('emergency_failures_page.add_failure_button')}
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            <Input
              placeholder={t('emergency_failures_page.filters.failure_number')}
            />
            <Input
              placeholder={t(
                'emergency_failures_page.filters.work_order_number'
              )}
            />
            <Input placeholder={t('emergency_failures_page.filters.item')} />
            <Input
              placeholder={t('emergency_failures_page.filters.categories')}
            />
            <Input
              type="date"
              placeholder={t('emergency_failures_page.filters.failure_date')}
            />
             <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 text-sm text-muted-foreground">
                <span>{t('emergency_failures_page.filters.failures_count')}:</span>
                <span className="font-bold text-foreground">{emergencyFailures?.length || 0}</span>
            </div>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('emergency_failures_page.filters.failure_type')}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {t('emergency_failures_page.filters.all')}
                </SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="work_finished">
              <SelectTrigger>
                <SelectValue
                  placeholder={t('emergency_failures_page.filters.status')}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="work_finished">
                  {t('emergency_failures_page.filters.work_finished')}
                </SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('emergency_failures_page.filters.contract')}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {t('emergency_failures_page.filters.all')}
                </SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={t('emergency_failures_page.filters.warehouse')}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  {t('emergency_failures_page.filters.all')}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">
                  <Checkbox aria-label={t('emergency_failures_page.table.select_all')} />
                </TableHead>
                <TableHead>
                  {t('emergency_failures_page.table.failure_number')}
                </TableHead>
                <TableHead>
                  {t('emergency_failures_page.table.work_order_number')}
                </TableHead>
                <TableHead>
                  {t('emergency_failures_page.table.failure_date')}
                </TableHead>
                <TableHead>
                  {t('emergency_failures_page.table.failure_type')}
                </TableHead>
                <TableHead>{t('emergency_failures_page.table.category')}</TableHead>
                <TableHead>{t('emergency_failures_page.table.status')}</TableHead>
                <TableHead>
                  {t('emergency_failures_page.table.completion_percentage')}
                </TableHead>
                <TableHead>
                  {t('emergency_failures_page.table.materials_percentage')}
                </TableHead>
                <TableHead>{t('emergency_failures_page.table.items')}</TableHead>
                <TableHead className='text-center'>{t('emergency_failures_page.table.notes')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                    <TableCell colSpan={11} className="h-60 text-center">
                        <LoaderCircle className="mx-auto animate-spin" />
                    </TableCell>
                </TableRow>
              ) : emergencyFailures && emergencyFailures.length > 0 ? (
                emergencyFailures.map((failure) => (
                    <TableRow key={failure.id}>
                    <TableCell>
                        <Checkbox aria-label={`Select failure ${failure.failureNumber}`} />
                    </TableCell>
                    <TableCell>
                        <Link href="#" className="font-medium text-primary hover:underline">
                        {failure.failureNumber}
                        </Link>
                    </TableCell>
                    <TableCell>{failure.workOrderNumber || 'N/A'}</TableCell>
                    <TableCell>{failure.failureDate}</TableCell>
                    <TableCell>{failure.failureType}</TableCell>
                    <TableCell>{failure.category}</TableCell>
                    <TableCell>{failure.status}</TableCell>
                    <TableCell>
                        <ProgressCircle percentage={failure.completionPercentage || 0} size={40} strokeWidth={4} />
                    </TableCell>
                    <TableCell>
                        <ProgressCircle percentage={failure.materialsPercentage || 0} size={40} strokeWidth={4} />
                    </TableCell>
                    <TableCell>{failure.itemsCount}</TableCell>
                    <TableCell>
                        <div className="flex items-center justify-center gap-1">
                        <Button variant="ghost" size="icon">
                            <Pin className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <FilePen className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Trash2 className="size-4 text-destructive" />
                        </Button>
                        <Button variant="ghost" size="icon">
                            <Eye className="size-4" />
                        </Button>
                        </div>
                    </TableCell>
                    </TableRow>
                ))
              ) : (
                <TableRow>
                    <TableCell
                    colSpan={11}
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
