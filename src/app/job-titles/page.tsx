'use client';

import {
  FilePen,
  LoaderCircle,
  PlusCircle,
  Trash2,
} from 'lucide-react';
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
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase, WithId } from '@/firebase';
import { collection, query, orderBy, doc, deleteDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export type JobTitle = {
  name: string;
  description?: string;
};

export default function JobTitlesPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const jobTitlesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'jobTitles'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: jobTitles, isLoading } = useCollection<JobTitle>(jobTitlesQuery);

  const handleDelete = async (jobTitleId: string) => {
    if (!firestore) return;
    if (window.confirm(t('job_titles_page.delete_confirm'))) {
      try {
        await deleteDoc(doc(firestore, 'jobTitles', jobTitleId));
        toast({
          title: t('job_titles_page.delete_toast.success_title'),
          description: t('job_titles_page.delete_toast.success_description'),
        });
      } catch (error) {
        console.error('Error deleting job title: ', error);
        toast({
          variant: 'destructive',
          title: t('job_titles_page.delete_toast.error_title'),
          description: t('job_titles_page.delete_toast.error_description'),
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('job_titles_page.title')}
        </h1>
        <Button asChild>
          <Link href="/job-titles/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('job_titles_page.add_job_title_button')}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className='p-0'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('job_titles_page.table.name')}</TableHead>
                <TableHead>
                  {t('job_titles_page.table.description')}
                </TableHead>
                <TableHead className="w-32 text-center">
                  {t('job_titles_page.table.actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      <span>{t('job_titles_page.loading')}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : jobTitles && jobTitles.length > 0 ? (
                jobTitles.map((jobTitle) => (
                  <TableRow key={jobTitle.id}>
                    <TableCell className="font-medium">
                      {jobTitle.name}
                    </TableCell>
                    <TableCell>
                      {jobTitle.description || 'N/A'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-center gap-2">
                        <Button asChild size="icon" variant="ghost">
                          <Link href={`/job-titles/edit/${jobTitle.id}`}>
                            <FilePen className="h-4 w-4 text-blue-500" />
                          </Link>
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(jobTitle.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="h-60 text-center text-muted-foreground"
                  >
                    {t('job_titles_page.no_data')}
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
