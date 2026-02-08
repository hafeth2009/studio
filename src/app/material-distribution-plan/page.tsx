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
import { Eye, LoaderCircle, Search, ArrowDownUp } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import type { Measurement } from '@/app/projects/page';
import dayjs from 'dayjs';

export default function MaterialDistributionPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const projectsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'projects'), orderBy('receiptDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: projects, isLoading } = useCollection<Measurement>(
    projectsQuery
  );

  return (
    <div className="flex flex-col gap-6">
       <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('material_distribution_plan_page.title')}
        </h1>
        <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
                <Search className="size-4" />
            </Button>
            <Select defaultValue="not_distributed">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={t('material_distribution_plan_page.filters.status')} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="not_distributed">{t('material_distribution_plan_page.filters.not_distributed')}</SelectItem>
                    <SelectItem value="distributed">{t('material_distribution_plan_page.filters.distributed')}</SelectItem>
                </SelectContent>
            </Select>
            <Button variant="outline">
                {t('material_distribution_plan_page.filters.sort_by_date')}
                <ArrowDownUp className="ms-2 size-4" />
            </Button>
        </div>
      </header>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16 text-center">{t('material_distribution_plan_page.table.actions')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.status')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.duration')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.receipt_date')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.name')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.measurement_number')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      <span>{t('projects_page.loading')}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : projects && projects.length > 0 ? (
                projects.map((project: WithId<Measurement>) => {
                  const endDate = dayjs(project.receiptDate).add(project.duration, 'day').format('DD-MM-YYYY');
                  return (
                  <TableRow key={project.id}>
                     <TableCell className="text-center">
                      <Button variant="ghost" size="icon">
                        <Eye className="size-5" />
                      </Button>
                    </TableCell>
                    <TableCell>{project.itemsCount}</TableCell>
                    <TableCell>{`${project.duration} ${t('projects_page.view_page.days')} - [${endDate}]`}</TableCell>
                    <TableCell>{project.receiptDate}</TableCell>
                    <TableCell>{project.name}</TableCell>
                    <TableCell>
                       <Link href={`/projects/view/${project.id}`} className="font-medium text-primary hover:underline">
                        {project.measurementNumber}
                      </Link>
                    </TableCell>
                  </TableRow>
                )})
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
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
