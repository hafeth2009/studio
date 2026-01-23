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
      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('material_distribution_plan_page.title')}
      </h1>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                    <Search className="size-4" />
                </Button>
                 <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder={t('material_distribution_plan_page.filters.placeholder1')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">{t('material_distribution_plan_page.filters.all')}</SelectItem>
                    </SelectContent>
                </Select>
                 <Select defaultValue="not_distributed">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder={t('material_distribution_plan_page.filters.status')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="not_distributed">{t('material_distribution_plan_page.filters.not_distributed')}</SelectItem>
                        <SelectItem value="distributed">{t('material_distribution_plan_page.filters.distributed')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-2">
                <Input type="date" className="w-fit" />
                 <Button variant="outline">
                    {t('material_distribution_plan_page.filters.sort_by_date')}
                    <ArrowDownUp className="ms-2 size-4" />
                </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('material_distribution_plan_page.table.measurement_number')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.name')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.receipt_date')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.duration')}</TableHead>
                <TableHead>{t('material_distribution_plan_page.table.status')}</TableHead>
                <TableHead className="text-center">{t('material_distribution_plan_page.table.actions')}</TableHead>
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
                projects.map((project: WithId<Measurement>) => (
                  <TableRow key={project.id}>
                    <TableCell>
                       <Link href="#" className="font-medium text-primary hover:underline">
                        {project.measurementNumber}
                      </Link>
                    </TableCell>
                    <TableCell>{project.name}</TableCell>
                    <TableCell>{project.receiptDate}</TableCell>
                    <TableCell>{t('material_distribution_plan_page.table.days', { count: project.duration })}</TableCell>
                    <TableCell>{project.status}</TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="icon">
                        <Eye className="size-5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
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
