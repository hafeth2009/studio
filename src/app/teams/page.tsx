'use client';

import { Eye, FilePen, LoaderCircle, PlusCircle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import React from 'react';
import { TeamDetailsDialog } from './components/team-details-dialog';

export type Employee = {
  nameAr: string;
};

export type Team = {
  name: string;
  description?: string;
  supervisorId?: string;
  vehiclePlateNumber?: string;
  employeeIds?: string[];
};

export default function TeamsPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const teamsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'teams'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: teams, isLoading: isLoadingTeams } = useCollection<Team>(teamsQuery);

  const employeesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'employees') : null),
    [firestore]
  );
  const { data: employees, isLoading: isLoadingEmployees } = useCollection<Employee>(employeesQuery);

  const employeeMap = React.useMemo(() => {
    if (!employees) return new Map<string, string>();
    return new Map(employees.map((e) => [e.id, e.nameAr]));
  }, [employees]);

  const isLoading = isLoadingTeams || isLoadingEmployees;

  const handleDelete = (teamId: string) => {
    if (!firestore) return;
    if (window.confirm(t('teams_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'teams', teamId));
      toast({
        title: t('teams_page.delete_toast.success_title'),
        description: t('teams_page.delete_toast.success_description'),
      });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-headline text-2xl font-semibold">
          {t('teams_page.title')}
        </h1>
        <Button asChild>
          <Link href="/teams/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('teams_page.add_team_button')}
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('teams_page.table.name')}</TableHead>
                <TableHead>{t('teams_page.table.supervisor')}</TableHead>
                <TableHead>{t('teams_page.table.vehicle')}</TableHead>
                <TableHead className="text-center">{t('teams_page.table.members_count')}</TableHead>
                <TableHead>{t('teams_page.table.description')}</TableHead>
                <TableHead className="w-32 text-center">
                  {t('teams_page.table.actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      <span>{t('teams_page.loading')}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : teams && teams.length > 0 ? (
                teams.map((team) => (
                  <TableRow key={team.id}>
                    <TableCell>
                        <TeamDetailsDialog team={team}>
                           <button className="font-medium text-primary hover:underline">{team.name}</button>
                        </TeamDetailsDialog>
                    </TableCell>
                    <TableCell>
                      {team.supervisorId ? (
                         <Link href={`/employees/view/${team.supervisorId}`} className="hover:underline">
                            {employeeMap.get(team.supervisorId) || 'N/A'}
                        </Link>
                      ) : (
                        'N/A'
                      )}
                    </TableCell>
                     <TableCell>
                      {team.vehiclePlateNumber || 'N/A'}
                    </TableCell>
                    <TableCell className="text-center">
                      {team.employeeIds?.length || 0}
                    </TableCell>
                    <TableCell>{team.description || 'N/A'}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TeamDetailsDialog team={team}>
                            <Button size="icon" variant="ghost">
                                <Eye className="h-4 w-4" />
                            </Button>
                        </TeamDetailsDialog>
                        <Button asChild size="icon" variant="ghost">
                          <Link href={`/teams/edit/${team.id}`}>
                            <FilePen className="h-4 w-4 text-blue-500" />
                          </Link>
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(team.id)}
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
                    colSpan={6}
                    className="h-60 text-center text-muted-foreground"
                  >
                    {t('teams_page.no_data')}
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
