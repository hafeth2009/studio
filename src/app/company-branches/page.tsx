'use client';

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
import { useLocale } from '@/hooks/use-locale';
import { FilePen, PlusCircle, Trash2, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export type Branch = {
  name: string;
  city: string;
};

export default function CompanyBranchesPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const branchesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'branches'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: branches, isLoading } = useCollection<Branch>(branchesQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('company_branches_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'branches', id));
      toast({
        title: t('company_branches_page.delete_toast.success_title'),
        description: t('company_branches_page.delete_toast.success_description'),
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('company_branches_page.title')}
        </h1>
        <Button asChild>
          <Link href="/company-branches/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('company_branches_page.add_branch_button')}
          </Link>
        </Button>
      </header>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>{t('company_branches_page.table.branch_name')}</TableHead>
                <TableHead>{t('company_branches_page.table.city')}</TableHead>
                <TableHead className="w-32 text-center">{t('company_branches_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : branches && branches.length > 0 ? (
                branches.map((branch) => (
                  <TableRow key={branch.id}>
                    <TableCell>{branch.name}</TableCell>
                    <TableCell>{branch.city}</TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                          <Button asChild variant="ghost" size="icon">
                            <Link href={`/company-branches/edit/${branch.id}`}>
                              <FilePen className="h-4 w-4 text-blue-500" />
                            </Link>
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(branch.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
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
