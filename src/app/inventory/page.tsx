import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Warehouse } from 'lucide-react';

export default function InventoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Inventory Management</CardTitle>
        <CardDescription>
          Define warehouses, materials, and track stock movements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <Warehouse className="size-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">
            Inventory Module Coming Soon
          </h2>
          <p className="max-w-md text-muted-foreground">
            This section will enable you to manage your warehouses, define materials with minimum stock levels, and record all inventory transactions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
