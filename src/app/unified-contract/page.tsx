'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import { Home, PlusCircle, FilePen, Trash2, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';


export type UnifiedContract = {
  name: string;
  contractNumber: string;
};


export default function UnifiedContractPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const contractsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'unifiedContracts'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: contracts, isLoading } = useCollection<UnifiedContract>(contractsQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('unified_contract_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'unifiedContracts', id));
      toast({
        title: t('unified_contract_page.delete_toast.success_title'),
        description: t('unified_contract_page.delete_toast.success_description'),
      });
    }
  };


  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('nav.unified_contract')}
        </h1>
        <Button asChild>
          <Link href="/unified-contract/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('unified_contract_page.add_button')}
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className='p-0'>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('unified_contract_page.table.name')}</TableHead>
                <TableHead>{t('unified_contract_page.table.number')}</TableHead>
                <TableHead className="w-32 text-center">{t('job_titles_page.table.actions')}</TableHead>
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
              ) : contracts && contracts.length > 0 ? (
                contracts.map((contract) => (
                  <TableRow key={contract.id}>
                    <TableCell className="font-medium">
                      <Link href={`/unified-contract/edit/${contract.id}`} className="hover:underline">
                        {contract.name}
                      </Link>
                    </TableCell>
                    <TableCell>{contract.contractNumber}</TableCell>
                    <TableCell>
                      <div className="flex justify-center gap-2">
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/unified-contract/edit/${contract.id}`}>
                            <FilePen className="h-4 w-4 text-blue-500" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => handleDelete(contract.id)}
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
                    className="h-24 text-center text-muted-foreground"
                  >
                    {t('unified_contract_page.no_data')}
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
