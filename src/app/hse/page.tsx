import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { HardHat } from 'lucide-react';

export default function HsePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">HSE Management</CardTitle>
        <CardDescription>
          Track accidents, near misses, and manage work permits.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <HardHat className="size-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">
            HSE Module Coming Soon
          </h2>
          <p className="max-w-md text-muted-foreground">
            This section will be dedicated to managing all safety-related aspects, including incident reporting, PPE tracking, and work permits.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
