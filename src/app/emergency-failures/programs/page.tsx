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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle, FilePen, Printer, Trash2, Copy } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  WithId,
  useMemoFirebase,
  deleteDocument,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export type EmergencyFailureProgram = {
  failureDate: string;
  failureNumber: string;
  completedCost: number;
};

export default function EmergencyFailuresProgramsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const programsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'emergencyFailures'), orderBy('failureDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: programs, isLoading } = useCollection<EmergencyFailureProgram>(programsQuery);

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('emergency_failures_page.programs.delete_confirm'))) {
      try {
        await deleteDocument(doc(firestore, 'emergencyFailures', id));
        toast({
          title: t('emergency_failures_page.programs.delete_toast.success_title'),
        });
      } catch (e) {
        console.error(e);
        toast({
          variant: 'destructive',
          title: t('emergency_failures_page.programs.delete_toast.error_title'),
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('emergency_failures_page.programs.title')}
        </h1>
        <div className="flex items-center gap-4">
          <Input placeholder={t('emergency_failures_page.programs.search_placeholder')} className="w-auto" />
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
                  {t('nav.emergency_failures_programs')}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-40 text-center">{t('emergency_failures_page.programs.table.actions')}</TableHead>
                <TableHead>{t('emergency_failures_page.programs.table.completed_cost')}</TableHead>
                <TableHead>{t('emergency_failures_page.programs.table.program_number')}</TableHead>
                <TableHead>{t('emergency_failures_page.programs.table.program_date')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-60 text-center text-muted-foreground">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : programs && programs.length > 0 ? (
                programs.map((program) => (
                  <TableRow key={program.id}>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(program.id)} className="text-destructive">
                          <Trash2 className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Printer className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Copy className="size-4" />
                        </Button>
                         <Button variant="ghost" size="icon">
                          <FilePen className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>{program.completedCost?.toFixed(2) || '0.00'}</TableCell>
                    <TableCell>{program.failureNumber}</TableCell>
                    <TableCell>{program.failureDate}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-60 text-center text-muted-foreground">
                    {t('projects_page.no_data')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>

    </div>
  );
}
