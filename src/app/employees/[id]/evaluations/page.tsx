'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle, PlusCircle, FilePen, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useFirestore, useCollection, useMemoFirebase, useDoc, WithId, deleteDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import type { Employee } from '../view/[id]/page';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import dayjs from 'dayjs';
import { useToast } from '@/hooks/use-toast';
import { EmployeeViewHeader } from '../../components/employee-view-header';

export type EvaluationRecord = {
    title: string;
    templateUsed: string;
    periodFrom: string;
    periodTo: string;
    evaluationDate: any;
    evaluatorName: string;
    overallRating?: number;
};


export default function EmployeeEvaluationsPage() {
  const { t } = useLocale();
  const params = useParams();
  const router = useRouter();
  const firestore = useFirestore();
  const { toast } = useToast();
  const employeeId = params.id as string;

  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading: isLoadingEmployee } = useDoc<Employee>(employeeDocRef);

  const evaluationsQuery = useMemoFirebase(
    () => (firestore && employeeId ? query(collection(firestore, `employees/${employeeId}/evaluations`), orderBy('evaluationDate', 'desc')) : null),
    [firestore, employeeId]
  );
  const { data: evaluations, isLoading: isLoadingEvaluations } = useCollection<EvaluationRecord>(evaluationsQuery);

  const handleDelete = (evaluationId: string) => {
    if (!firestore || !employeeId) return;
    if (window.confirm(t('evaluations_page.delete_confirm'))) {
      const docRef = doc(firestore, `employees/${employeeId}/evaluations`, evaluationId);
      deleteDocumentNonBlocking(docRef);
      toast({
        title: t('evaluations_page.delete_toast.success_title'),
      });
    }
  };

  const formatDate = (date: any) => {
    if (!date) return '---';
    const d = date.seconds ? dayjs.unix(date.seconds) : dayjs(date);
    return d.format('YYYY-MM-DD');
  }

  const isLoading = isLoadingEmployee || isLoadingEvaluations;

  return (
    <div className="flex flex-col gap-6">
      <EmployeeViewHeader
        employeeId={employeeId}
        employeeNameAr={employee?.nameAr}
        employeeNameEn={employee?.nameEn}
      />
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
                <Link href={`/employees/view/${employeeId}`}>{employee?.nameAr || '...'}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('nav.evaluations')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

      <div className="flex items-center justify-between">
         <h1 className="font-headline text-2xl font-semibold">
            {t('evaluations_page.title')}
        </h1>
        <Button asChild>
            <Link href={`/employees/${employeeId}/evaluations/add`}>
                <PlusCircle className="me-2 size-4" />
                {t('evaluations_page.add_evaluation')}
            </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('evaluations_page.table.title')}</TableHead>
                <TableHead>{t('evaluations_page.table.period')}</TableHead>
                <TableHead>{t('evaluations_page.table.evaluation_date')}</TableHead>
                <TableHead>{t('evaluations_page.table.evaluator')}</TableHead>
                <TableHead>{t('evaluations_page.table.rating')}</TableHead>
                <TableHead className="w-32 text-center">{t('evaluations_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-60 text-center">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : evaluations && evaluations.length > 0 ? (
                evaluations.map((evaluation) => (
                  <TableRow key={evaluation.id}>
                    <TableCell className="font-medium">{evaluation.title}</TableCell>
                    <TableCell>{formatDate(evaluation.periodFrom)} - {formatDate(evaluation.periodTo)}</TableCell>
                    <TableCell>{formatDate(evaluation.evaluationDate)}</TableCell>
                    <TableCell>{evaluation.evaluatorName}</TableCell>
                    <TableCell>{evaluation.overallRating || '---'}</TableCell>
                    <TableCell className="text-center">
                        <div className="flex justify-center gap-1">
                            <Button variant="ghost" size="icon">
                                <FilePen className="size-4" />
                            </Button>
                             <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(evaluation.id)}>
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-60 text-center text-muted-foreground">
                    {t('evaluations_page.no_data')}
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
