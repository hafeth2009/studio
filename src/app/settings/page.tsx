import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Settings</CardTitle>
        <CardDescription>
          Manage system settings, roles, and preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <Settings className="size-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">
            Settings Module Coming Soon
          </h2>
          <p className="max-w-md text-muted-foreground">
            This section will allow administrators to configure roles, manage user permissions, and customize application settings.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
