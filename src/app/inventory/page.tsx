'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Package,
  Warehouse,
  Move,
  ShoppingCart,
  Tag,
  PlusCircle,
  FilePen,
  Trash2,
  LoaderCircle,
  MoreHorizontal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import React from 'react';
import dayjs from 'dayjs';
import { useToast } from '@/hooks/use-toast';

// Section-specific types
export type Material = {
  name: string;
  warehouse: string;
  unit: string;
  stock: number;
  minStock: number;
};

export type WarehouseData = {
  name: string;
  location: string;
  manager: string;
};

export type Purchase = {
  materialId: string;
  quantity: number;
  unitPrice: number;
  supplier: string;
  purchaseDate: any;
  invoiceNumber?: string;
};

export type Sale = {
  materialId: string;
  quantity: number;
  unitPrice: number;
  customer: string;
  saleDate: any;
  invoiceNumber?: string;
};

export type MaterialInfo = {
  name: string;
  unitOfMeasure: string;
};

export default function InventoryPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-2xl font-semibold">
        {t('nav.inventory')}
      </h1>
      <Tabs defaultValue="materials" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="materials">
              <Package className="me-2" />
              {t('inventory_page.tabs.materials')}
            </TabsTrigger>
            <TabsTrigger value="warehouses">
              <Warehouse className="me-2" />
              {t('inventory_page.tabs.warehouses')}
            </TabsTrigger>
            <TabsTrigger value="purchases">
              <ShoppingCart className="me-2" />
              {t('nav.purchases')}
            </TabsTrigger>
            <TabsTrigger value="sales">
              <Tag className="me-2" />
              {t('nav.sales')}
            </TabsTrigger>
            <TabsTrigger value="movements">
              <Move className="me-2" />
              {t('inventory_page.tabs.movements')}
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="materials">
          <MaterialsTab />
        </TabsContent>
        <TabsContent value="warehouses">
          <WarehousesTab />
        </TabsContent>
        <TabsContent value="purchases">
          <PurchasesTab />
        </TabsContent>
        <TabsContent value="sales">
          <SalesTab />
        </TabsContent>
        <TabsContent value="movements">
          <MovementsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Tab Components
function MaterialsTab() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const materialsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'materials'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: materials, isLoading } = useCollection<Material>(materialsQuery);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">
            {t('inventory_page.materials.title')}
          </CardTitle>
          <CardDescription>
            {t('inventory_page.materials.description')}
          </CardDescription>
        </div>
        <Button size="sm">
          <PlusCircle className="me-2 h-4 w-4" />
          {t('inventory_page.add_material_button')}
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                {t('inventory_page.materials.table.name')}
              </TableHead>
              <TableHead>
                {t('inventory_page.materials.table.warehouse')}
              </TableHead>
              <TableHead>{t('inventory_page.materials.table.stock')}</TableHead>
              <TableHead className="hidden md:table-cell">
                {t('inventory_page.materials.table.min_stock')}
              </TableHead>
              <TableHead>
                <span className="sr-only">
                  {t('inventory_page.materials.table.actions')}
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
               <TableRow>
                  <TableCell colSpan={5} className="h-60 text-center text-muted-foreground">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
            ) : (
            materials?.map((material) => (
              <TableRow key={material.id}>
                <TableCell className="font-medium">{material.name}</TableCell>
                <TableCell>{material.warehouse}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      material.stock < material.minStock
                        ? 'destructive'
                        : 'outline'
                    }
                  >
                    {material.stock} {material.unit}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {material.minStock} {material.unit}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        aria-haspopup="true"
                        size="icon"
                        variant="ghost"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">
                          {t('inventory_page.materials.table.toggle_menu')}
                        </span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>
                        {t('inventory_page.materials.table.actions')}
                      </DropdownMenuLabel>
                      <DropdownMenuItem>
                        {t('inventory_page.materials.table.edit')}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        {t('inventory_page.materials.table.view_movements')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function WarehousesTab() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const warehousesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'warehouses'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: warehouses, isLoading } = useCollection<WarehouseData>(warehousesQuery);
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">
            {t('inventory_page.warehouses.title')}
          </CardTitle>
          <CardDescription>
            {t('inventory_page.warehouses.description')}
          </CardDescription>
        </div>
        <Button size="sm">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('inventory_page.add_warehouse_button')}
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                {t('inventory_page.warehouses.table.name')}
              </TableHead>
              <TableHead>
                {t('inventory_page.warehouses.table.location')}
              </TableHead>
              <TableHead>
                {t('inventory_page.warehouses.table.manager')}
              </TableHead>
              <TableHead>
                <span className="sr-only">
                  {t('inventory_page.warehouses.table.actions')}
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             {isLoading ? (
               <TableRow>
                  <TableCell colSpan={4} className="h-60 text-center text-muted-foreground">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
            ) : (
            warehouses?.map((warehouse) => (
              <TableRow key={warehouse.id}>
                <TableCell className="font-medium">
                  {warehouse.name}
                </TableCell>
                <TableCell>{warehouse.location}</TableCell>
                <TableCell>{warehouse.manager}</TableCell>
                <TableCell>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">
                      {t('inventory_page.warehouses.table.toggle_menu')}
                    </span>
                  </Button>
                </TableCell>
              </TableRow>
            ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function PurchasesTab() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const purchasesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(
            collection(firestore, 'purchases'),
            orderBy('purchaseDate', 'desc')
          )
        : null,
    [firestore]
  );
  const { data: purchases, isLoading: isLoadingPurchases } =
    useCollection<Purchase>(purchasesQuery);

  const materialsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'materials') : null),
    [firestore]
  );
  const { data: materials, isLoading: isLoadingMaterials } =
    useCollection<MaterialInfo>(materialsQuery);

  const materialMap = React.useMemo(() => {
    if (!materials) return new Map<string, MaterialInfo>();
    return new Map(materials.map((m) => [m.id, m]));
  }, [materials]);

  const isLoading = isLoadingPurchases || isLoadingMaterials;

  const handleDelete = async (purchaseId: string) => {
    if (!firestore) return;
    if (window.confirm(t('purchases_page.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(doc(firestore, 'purchases', purchaseId));
        toast({
          title: t('purchases_page.delete_toast.success_title'),
          description: t('purchases_page.delete_toast.success_description'),
        });
      } catch (error) {
        // Error is handled globally
      }
    }
  };
  
  const formatDate = (date: any) => {
    if (!date) return 'N/A';
    if (date.seconds) return dayjs.unix(date.seconds).format('YYYY-MM-DD');
    return dayjs(date).format('YYYY-MM-DD');
  }

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">{t('nav.purchases')}</CardTitle>
          <CardDescription>{t('inventory_page.purchases.description')}</CardDescription>
        </div>
        <Button asChild size="sm">
          <Link href="/inventory/purchases/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('purchases_page.add_button')}
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('purchases_page.table.material')}</TableHead>
              <TableHead>{t('purchases_page.table.quantity')}</TableHead>
              <TableHead>{t('purchases_page.table.unit_price')}</TableHead>
              <TableHead>{t('purchases_page.table.total_price')}</TableHead>
              <TableHead>{t('purchases_page.table.supplier')}</TableHead>
              <TableHead>{t('purchases_page.table.purchase_date')}</TableHead>
              <TableHead className="w-32 text-center">
                {t('purchases_page.table.actions')}
              </TableHead>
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
            ) : purchases && purchases.length > 0 ? (
              purchases.map((purchase) => (
                <TableRow key={purchase.id}>
                  <TableCell className="font-medium">
                    {materialMap.get(purchase.materialId)?.name || '...'}
                  </TableCell>
                  <TableCell>
                    {purchase.quantity}{' '}
                    {materialMap.get(purchase.materialId)?.unitOfMeasure || ''}
                  </TableCell>
                  <TableCell>{purchase.unitPrice.toFixed(2)}</TableCell>
                  <TableCell>
                    {(purchase.quantity * purchase.unitPrice).toFixed(2)}
                  </TableCell>
                  <TableCell>{purchase.supplier}</TableCell>
                  <TableCell>{formatDate(purchase.purchaseDate)}</TableCell>
                  <TableCell className="text-center">
                     <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(purchase.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-60 text-center text-muted-foreground"
                >
                  {t('purchases_page.no_data')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function SalesTab() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const salesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'sales'), orderBy('saleDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: sales, isLoading: isLoadingSales } = useCollection<Sale>(salesQuery);

  const materialsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'materials') : null),
    [firestore]
  );
  const { data: materials, isLoading: isLoadingMaterials } =
    useCollection<MaterialInfo>(materialsQuery);

  const materialMap = React.useMemo(() => {
    if (!materials) return new Map<string, MaterialInfo>();
    return new Map(materials.map((m) => [m.id, m]));
  }, [materials]);

  const isLoading = isLoadingSales || isLoadingMaterials;

  const handleDelete = async (saleId: string) => {
    if (!firestore) return;
    if (window.confirm(t('sales_page.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(doc(firestore, 'sales', saleId));
        toast({
          title: t('sales_page.delete_toast.success_title'),
          description: t('sales_page.delete_toast.success_description'),
        });
      } catch (error) {
        // Error is handled globally
      }
    }
  };

  const formatDate = (date: any) => {
    if (!date) return 'N/A';
    if (date.seconds) return dayjs.unix(date.seconds).format('YYYY-MM-DD');
    return dayjs(date).format('YYYY-MM-DD');
  }

  return (
    <Card>
       <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">{t('nav.sales')}</CardTitle>
          <CardDescription>{t('inventory_page.sales.description')}</CardDescription>
        </div>
        <Button asChild size="sm">
          <Link href="/inventory/sales/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('sales_page.add_button')}
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
      <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('sales_page.table.material')}</TableHead>
                <TableHead>{t('sales_page.table.quantity')}</TableHead>
                <TableHead>{t('sales_page.table.unit_price')}</TableHead>
                <TableHead>{t('sales_page.table.total_price')}</TableHead>
                <TableHead>{t('sales_page.table.customer')}</TableHead>
                <TableHead>{t('sales_page.table.sale_date')}</TableHead>
                <TableHead className="w-32 text-center">
                  {t('sales_page.table.actions')}
                </TableHead>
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
              ) : sales && sales.length > 0 ? (
                sales.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-medium">
                      {materialMap.get(sale.materialId)?.name || '...'}
                    </TableCell>
                    <TableCell>
                      {sale.quantity}{' '}
                      {materialMap.get(sale.materialId)?.unitOfMeasure || ''}
                    </TableCell>
                    <TableCell>{sale.unitPrice.toFixed(2)}</TableCell>
                    <TableCell>
                      {(sale.quantity * sale.unitPrice).toFixed(2)}
                    </TableCell>
                    <TableCell>{sale.customer}</TableCell>
                    <TableCell>{formatDate(sale.saleDate)}</TableCell>
                    <TableCell className="text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(sale.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="h-60 text-center text-muted-foreground"
                  >
                    {t('sales_page.no_data')}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
      </CardContent>
    </Card>
  )
}


function MovementsTab() {
  const { t } = useLocale();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">
          {t('inventory_page.movements.title')}
        </CardTitle>
        <CardDescription>
          {t('inventory_page.movements.description')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
          <h2 className="text-xl font-semibold">{t('coming_soon.title')}</h2>
          <p className="max-w-md text-muted-foreground">
            {t('coming_soon.description')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
