import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BadgeCheck } from 'lucide-react';

export default function QualityPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Quality Management</CardTitle>
        <CardDescription>
          Record inspections, manage NCRs, and track corrective actions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <BadgeCheck className="size-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">
            Quality Module Coming Soon
          </h2>
          <p className="max-w-md text-muted-foreground">
            This section will be your hub for all quality control activities, from inspection reports to managing non-conformance and corrective actions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
