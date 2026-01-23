import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FolderKanban } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Projects</CardTitle>
        <CardDescription>
          Manage projects, contracts, and assigned resources.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <FolderKanban className="size-8 text-primary" />
          </div>
          <h2 className="text-xl font-semibold">
            Project Management Coming Soon
          </h2>
          <p className="max-w-md text-muted-foreground">
            This section will allow you to define projects, link contractors, and
            track the allocation of employees and materials.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
