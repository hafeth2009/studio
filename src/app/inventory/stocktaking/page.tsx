'use client';

import {
  FilePen,
  LoaderCircle,
  PlusCircle,
  Search,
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
import dayjs from 'dayjs';

export type Stocktake = {
  title: string;
  date: string | { seconds: number; nanoseconds: number };
};

export default function StocktakingPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const stocktakesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'stocktakes'), orderBy('date', 'desc'))
        : null,
    [firestore]
  );
  const { data: stocktakes, isLoading } = useCollection<Stocktake>(stocktakesQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('stocktaking_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'stocktakes', id));
      toast({
        title: t('stocktaking_page.delete_toast.success_title'),
        description: t('stocktaking_page.delete_toast.success_description'),
      });
    }
  };

  const formatDate = (date: any) => {
    if (!date) return 'N/A';
    if (typeof date === 'string') return dayjs(date).format('YYYY-MM-DD');
    if (date.seconds) return dayjs.unix(date.seconds).format('YYYY-MM-DD');
    return 'Invalid Date';
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('stocktaking_page.title')}
        </h1>
        <Button asChild>
          <Link href="/inventory/stocktaking/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('stocktaking_page.add_button')}
          </Link>
        </Button>
      </header>

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-40">{t('stocktaking_page.table.date')}</TableHead>
              <TableHead>{t('stocktaking_page.table.title')}</TableHead>
              <TableHead className="w-32 text-center">
                {t('stocktaking_page.table.actions')}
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
                  <LoaderCircle className="mx-auto animate-spin" />
                </TableCell>
              </TableRow>
            ) : stocktakes && stocktakes.length > 0 ? (
              stocktakes.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{formatDate(item.date)}</TableCell>
                  <TableCell className="font-medium">{item.title}</TableCell>
                  <TableCell>
                    <div className="flex justify-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Search className="h-4 w-4 text-blue-500" />
                      </Button>
                       <Button asChild variant="ghost" size="icon">
                          <Link href={`/inventory/stocktaking/edit/${item.id}`}>
                            <FilePen className="h-4 w-4 text-green-500" />
                          </Link>
                        </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive"
                        onClick={() => handleDelete(item.id)}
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
                  {t('stocktaking_page.no_data')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
