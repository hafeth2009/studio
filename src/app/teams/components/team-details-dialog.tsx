'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { WithId, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, where, query } from 'firebase/firestore';
import { LoaderCircle, Users } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import type { Employee } from '@/app/employees/page';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Team as TeamType } from '../page';

interface TeamDetailsDialogProps {
  team: WithId<TeamType>;
  children: React.ReactNode;
}

function TeamMembers({ team }: { team: WithId<TeamType> }) {
    const { t, locale } = useLocale();
    const firestore = useFirestore();

    const allMemberIds = React.useMemo(() => {
        const ids = new Set(team.employeeIds || []);
        if (team.supervisorId) ids.add(team.supervisorId);
        return Array.from(ids);
    }, [team.employeeIds, team.supervisorId]);

    const membersQuery = useMemoFirebase(() => {
        if (!firestore || allMemberIds.length === 0) return null;
        return query(collection(firestore, 'employees'), where('__name__', 'in', allMemberIds));
    }, [firestore, allMemberIds]);

    const { data: members, isLoading } = useCollection<Employee>(membersQuery);

    if (isLoading) {
        return <div className="flex justify-center p-4"><LoaderCircle className="animate-spin" /></div>;
    }

    return (
        <div className="space-y-4">
            <h4 className="font-semibold">{t('teams_page.details.team_members')}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-64 overflow-y-auto p-1">
                {members && members.length > 0 ? (
                    members.map(member => (
                        <div key={member.id} className="flex items-center gap-3 rounded-md border p-3">
                             <Avatar>
                                <AvatarImage src={member.photoUrl} />
                                <AvatarFallback>{(locale === 'ar' ? member.nameAr : member.nameEn).charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                                <span className="font-medium">{locale === 'ar' ? member.nameAr : member.nameEn}</span>
                                <span className="text-sm text-muted-foreground">{member.jobTitle} {member.id === team.supervisorId && `(${t('teams_page.details.supervisor')})`}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-muted-foreground">{t('teams_page.details.no_members')}</p>
                )}
            </div>
        </div>
    );
}

export function TeamDetailsDialog({ team, children }: TeamDetailsDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { t } = useLocale();

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-headline">
            <Users />
            {team.name}
          </DialogTitle>
          <DialogDescription>
            {team.description || t('teams_page.details.no_description')}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
            <TeamMembers team={team} />
        </div>

        <DialogFooter>
          <Button variant="secondary" onClick={() => setIsOpen(false)}>
            {t('teams_page.details.close_button')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
