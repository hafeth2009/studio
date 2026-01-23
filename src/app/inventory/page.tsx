'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { materials, warehouses } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';

export default function InventoryPage() {
    const { t } = useLocale();

  return (
    <Tabs defaultValue="materials" className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="materials">{t('inventory_page.tabs.materials')}</TabsTrigger>
          <TabsTrigger value="warehouses">{t('inventory_page.tabs.warehouses')}</TabsTrigger>
          <TabsTrigger value="movements">{t('inventory_page.tabs.movements')}</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm" variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('inventory_page.add_movement_button')}
            </Button>
            <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('inventory_page.add_material_button')}
            </Button>
        </div>
      </div>
      <TabsContent value="materials">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('inventory_page.materials.title')}</CardTitle>
            <CardDescription>{t('inventory_page.materials.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('inventory_page.materials.table.name')}</TableHead>
                  <TableHead>{t('inventory_page.materials.table.warehouse')}</TableHead>
                  <TableHead>{t('inventory_page.materials.table.stock')}</TableHead>
                  <TableHead className="hidden md:table-cell">{t('inventory_page.materials.table.min_stock')}</TableHead>
                  <TableHead>
                    <span className="sr-only">{t('inventory_page.materials.table.actions')}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {materials.map((material) => (
                  <TableRow key={material.id}>
                    <TableCell className="font-medium">{material.name}</TableCell>
                    <TableCell>{material.warehouse}</TableCell>
                    <TableCell>
                      <Badge variant={material.stock < material.minStock ? 'destructive' : 'outline'}>
                        {material.stock} {material.unit}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{material.minStock} {material.unit}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">{t('inventory_page.materials.table.toggle_menu')}</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>{t('inventory_page.materials.table.actions')}</DropdownMenuLabel>
                          <DropdownMenuItem>{t('inventory_page.materials.table.edit')}</DropdownMenuItem>
                          <DropdownMenuItem>{t('inventory_page.materials.table.view_movements')}</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="warehouses">
      <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('inventory_page.warehouses.title')}</CardTitle>
            <CardDescription>{t('inventory_page.warehouses.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('inventory_page.warehouses.table.name')}</TableHead>
                  <TableHead>{t('inventory_page.warehouses.table.location')}</TableHead>
                  <TableHead>{t('inventory_page.warehouses.table.manager')}</TableHead>
                  <TableHead>
                    <span className="sr-only">{t('inventory_page.warehouses.table.actions')}</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {warehouses.map((warehouse) => (
                  <TableRow key={warehouse.id}>
                    <TableCell className="font-medium">{warehouse.name}</TableCell>
                    <TableCell>{warehouse.location}</TableCell>
                    <TableCell>{warehouse.manager}</TableCell>
                    <TableCell>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">{t('inventory_page.warehouses.table.toggle_menu')}</span>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="movements">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">{t('inventory_page.movements.title')}</CardTitle>
                <CardDescription>{t('inventory_page.movements.description')}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
                    <h2 className="text-xl font-semibold">{t('coming_soon.title')}</h2>
                    <p className="max-w-md text-muted-foreground">{t('coming_soon.description')}</p>
                </div>
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
