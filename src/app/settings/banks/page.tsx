'use client';

import {
  FilePen,
  LoaderCircle,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Home } from 'lucide-react';

export type Bank = {
  name: string;
};

export default function BanksPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const banksQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'banks'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: banks, isLoading } = useCollection<Bank>(banksQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('banks_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'banks', id));
      toast({
        title: t('banks_page.delete_toast.success_title'),
        description: t('banks_page.delete_toast.success_description'),
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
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
              <Link href="/settings">{t('nav.settings')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('nav.banks')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('banks_page.title')}
        </h1>
        <Button asChild>
          <Link href="/settings/banks/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('banks_page.add_button')}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('banks_page.table.name')}</TableHead>
                <TableHead className="w-32 text-center">{t('job_titles_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={2}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : banks && banks.length > 0 ? (
                banks.map((bank) => (
                  <TableRow key={bank.id}>
                    <TableCell className="font-medium">{bank.name}</TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/settings/banks/edit/${bank.id}`}>
                            <FilePen className="h-4 w-4 text-blue-500" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => handleDelete(bank.id)}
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
                    colSpan={2}
                    className="h-24 text-center text-muted-foreground"
                  >
                    {t('banks_page.no_data')}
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
