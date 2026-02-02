'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import {
  FilePen,
  Image as ImageIcon,
  Plus,
  Printer,
  ChevronDown,
  LoaderCircle,
  Trash2,
} from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export type Vehicle = {
  vehicleCode: string;
  plateNumber: string;
  brand: string;
  description: string;
  model: string;
  endDate: string;
};

export default function CompanyVehiclesPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const vehiclesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'vehicles'), orderBy('vehicleCode', 'asc'))
        : null,
    [firestore]
  );
  const { data: vehicles, isLoading } = useCollection<Vehicle>(vehiclesQuery);

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('company_vehicles_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'vehicles', id));
      toast({
        title: t('company_vehicles_page.delete_toast.success_title'),
        description: t('company_vehicles_page.delete_toast.success_description'),
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('company_vehicles_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>
                <Printer className="me-2" />
                {t('company_vehicles_page.print')}
                <ChevronDown className="ms-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Print View</DropdownMenuItem>
              <DropdownMenuItem>Print All</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="secondary" asChild>
            <Link href="/company-vehicles/add">
              <Plus className="me-2" />
              {t('company_vehicles_page.add_vehicle')}
            </Link>
          </Button>
        </div>
      </header>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-16"></TableHead>
                <TableHead>
                  {t('company_vehicles_page.table.vehicle_code')}
                </TableHead>
                <TableHead>
                  {t('company_vehicles_page.table.plate_number')}
                </TableHead>
                <TableHead>
                  {t('company_vehicles_page.table.brand')}
                </TableHead>
                <TableHead>
                  {t('company_vehicles_page.table.description')}
                </TableHead>
                <TableHead>
                  {t('company_vehicles_page.table.model')}
                </TableHead>
                <TableHead>
                  {t('company_vehicles_page.table.end_date')}
                </TableHead>
                <TableHead className="w-24 text-center">
                  {t('company_vehicles_page.table.actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : vehicles && vehicles.length > 0 ? (
                vehicles.map((vehicle) => (
                  <TableRow key={vehicle.id}>
                    <TableCell>
                      <Button variant="ghost" size="icon">
                        <ImageIcon className="text-muted-foreground" />
                      </Button>
                    </TableCell>
                    <TableCell className="font-medium text-primary">
                      {vehicle.vehicleCode}
                    </TableCell>
                    <TableCell>{vehicle.plateNumber || ''}</TableCell>
                    <TableCell>{vehicle.brand || ''}</TableCell>
                    <TableCell>{vehicle.description}</TableCell>
                    <TableCell>{vehicle.model || ''}</TableCell>
                    <TableCell>{vehicle.endDate}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-1">
                        <Button asChild variant="ghost" size="icon">
                          <Link href={`/company-vehicles/edit/${vehicle.id}`}>
                            <FilePen className="text-blue-500" />
                          </Link>
                        </Button>
                         <Button variant="ghost" size="icon" onClick={() => handleDelete(vehicle.id)}>
                            <Trash2 className="text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={8}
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
