'use client';

import {
  FilePen,
  LoaderCircle,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
import { useFirestore, useCollection, useMemoFirebase, WithId } from '@/firebase';
import { collection, query, orderBy, doc, deleteDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export type Team = {
  name: string;
  description?: string;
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
  const { data: teams, isLoading } = useCollection<Team>(teamsQuery);

  const handleDelete = async (teamId: string) => {
    if (!firestore) return;
    if (window.confirm(t('teams_page.delete_confirm'))) {
      try {
        await deleteDoc(doc(firestore, 'teams', teamId));
        toast({
          title: t('teams_page.delete_toast.success_title'),
          description: t('teams_page.delete_toast.success_description'),
        });
      } catch (error) {
        console.error('Error deleting team: ', error);
        toast({
          variant: 'destructive',
          title: t('teams_page.delete_toast.error_title'),
          description: t('teams_page.delete_toast.error_description'),
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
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
        <CardContent className='p-0'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('teams_page.table.name')}</TableHead>
                <TableHead>
                  {t('teams_page.table.description')}
                </TableHead>
                <TableHead className="w-32 text-center">
                  {t('teams_page.table.actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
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
                    <TableCell className="font-medium">
                      {team.name}
                    </TableCell>
                    <TableCell>
                      {team.description || 'N/A'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-center gap-2">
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
                    colSpan={3}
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
