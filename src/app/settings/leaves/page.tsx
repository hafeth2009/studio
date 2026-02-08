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

export type LeaveType = {
  name: string;
};

export default function LeavesPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const leavesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'leaveTypes'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: leaveTypes, isLoading } = useCollection<LeaveType>(leavesQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('leaves_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'leaveTypes', id));
      toast({
        title: t('leaves_page.delete_toast.success_title'),
        description: t('leaves_page.delete_toast.success_description'),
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
            <BreadcrumbPage>{t('nav.leaves')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('leaves_page.title')}
        </h1>
        <Button asChild>
          <Link href="/settings/leaves/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('leaves_page.add_button')}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('leaves_page.table.name')}</TableHead>
                <TableHead className="w-32 text-center">{t('leaves_page.table.actions')}</TableHead>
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
              ) : leaveTypes && leaveTypes.length > 0 ? (
                leaveTypes.map((leaveType) => (
                  <TableRow key={leaveType.id}>
                    <TableCell className="font-medium">{leaveType.name}</TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/settings/leaves/edit/${leaveType.id}`}>
                            <FilePen className="h-4 w-4 text-blue-500" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => handleDelete(leaveType.id)}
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
                    {t('leaves_page.no_data')}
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
