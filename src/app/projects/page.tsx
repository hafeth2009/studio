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
import { projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLocale } from '@/hooks/use-locale';

export default function ProjectsPage() {
  const { t } = useLocale();
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-headline">{t('projects_page.title')}</CardTitle>
            <CardDescription>
              {t('projects_page.description')}
            </CardDescription>
          </div>
          <Button size="sm">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('projects_page.add_project_button')}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('projects_page.table.name')}</TableHead>
              <TableHead className="hidden md:table-cell">{t('projects_page.table.contractor')}</TableHead>
              <TableHead>{t('projects_page.table.status')}</TableHead>
              <TableHead className="hidden md:table-cell">
                {t('projects_page.table.end_date')}
              </TableHead>
              <TableHead>
                <span className="sr-only">{t('projects_page.table.actions')}</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell className="hidden md:table-cell">
                  {project.contractor}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      project.status === 'Ongoing' ? 'default' : project.status === 'Completed' ? 'secondary' : 'outline'
                    }
                    className={
                      project.status === 'Ongoing'
                        ? 'bg-blue-100 text-blue-800'
                        : project.status === 'Completed' ? 'bg-green-100 text-green-800' : ''
                    }
                  >
                    {t(`projects_page.status.${project.status.toLowerCase()}`)}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {project.endDate}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">{t('projects_page.table.toggle_menu')}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>{t('projects_page.table.actions')}</DropdownMenuLabel>
                      <DropdownMenuItem>{t('projects_page.table.view_details')}</DropdownMenuItem>
                      <DropdownMenuItem>{t('projects_page.table.edit')}</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
