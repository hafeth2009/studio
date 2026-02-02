'use client';

import {
  FilePen,
  LoaderCircle,
  PlusCircle,
  Printer,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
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

export type Covenant = {
  code: string;
  name: string;
  quantity: number;
  unit: string;
  price: number;
};

export default function CovenantsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const covenantsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'covenants'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: covenants, isLoading } = useCollection<Covenant>(covenantsQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('covenants_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'covenants', id));
      toast({
        title: t('covenants_page.delete_toast.success_title'),
        description: t('covenants_page.delete_toast.success_description'),
      });
    }
  };

  const totalValue = React.useMemo(() => {
    if (!covenants) return 0;
    return covenants.reduce((acc, cv) => acc + cv.price * cv.quantity, 0);
  }, [covenants]);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('covenants_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Printer className="me-2" />
            {t('covenants_page.print')}
          </Button>
          <Button asChild className="bg-green-600 text-white hover:bg-green-700">
            <Link href="/covenants/add">
              <PlusCircle className="me-2" />
              {t('covenants_page.add_covenant')}
            </Link>
          </Button>
        </div>
      </header>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('covenants_page.table_code')}</TableHead>
                <TableHead>{t('covenants_page.table_name')}</TableHead>
                <TableHead>{t('covenants_page.table_unit')}</TableHead>
                <TableHead>{t('covenants_page.table_quantity')}</TableHead>
                <TableHead>{t('covenants_page.table_price')}</TableHead>
                <TableHead>{t('covenants_page.table_total')}</TableHead>
                <TableHead className="w-32 text-center">{t('job_titles_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : covenants && covenants.length > 0 ? (
                covenants.map((covenant) => (
                  <TableRow key={covenant.id}>
                    <TableCell>{covenant.code}</TableCell>
                    <TableCell>{covenant.name}</TableCell>
                    <TableCell>{covenant.unit}</TableCell>
                    <TableCell>{covenant.quantity}</TableCell>
                    <TableCell>{covenant.price.toFixed(2)}</TableCell>
                    <TableCell>
                      {(covenant.price * covenant.quantity).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/covenants/edit/${covenant.id}`}>
                            <FilePen className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => handleDelete(covenant.id)}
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
                    colSpan={7}
                    className="h-24 text-center text-muted-foreground"
                  >
                    {t('covenants_page.no_items')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={6} className="text-right font-bold">
                  {t('covenants_page.table_total')}
                </TableCell>
                <TableCell className="font-bold">
                  {totalValue.toFixed(2)}
                </TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
