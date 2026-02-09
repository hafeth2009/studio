'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { useLocale } from '@/hooks/use-locale';
import { Home, FilePen, Printer, Star, CalendarDays, Cog, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { collection, query } from 'firebase/firestore';

interface EmployeeViewHeaderProps {
  employeeId: string;
  employeeNameAr?: string;
  employeeNameEn?: string;
}

export function EmployeeViewHeader({ employeeId, employeeNameAr, employeeNameEn }: EmployeeViewHeaderProps) {
  const { t } = useLocale();
  const firestore = useFirestore();

  const leavesQuery = useMemoFirebase(() => {
    if (!firestore || !employeeId) return null;
    return query(collection(firestore, `employees/${employeeId}/leaves`));
  }, [firestore, employeeId]);
  const { data: leaves } = useCollection(leavesQuery);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-primary">
        {employeeNameAr || '...'} <span className="text-muted-foreground">&raquo;</span> {employeeNameEn || '...'}
      </h1>
      <div className="flex items-center gap-2">
        <Button variant="outline" asChild>
          <Link href="/">
            <Home />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={`/employees/edit/${employeeId}`}>
            <FilePen />
          </Link>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {t('employees_page.view_page.print')} <ChevronDown className="ms-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>...</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-rose-600 text-white hover:bg-rose-700">
              <Star className="me-2 size-4" />
              {t('nav.evaluations')}
              <ChevronDown className="ms-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem asChild>
              <Link href={`/employees/${employeeId}/evaluations/add`}>
                {t('evaluations_page.add_evaluation')}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/employees/${employeeId}/evaluations`}>
                {t('evaluations_page.view_all_evaluations')}
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-red-500 text-white hover:bg-red-600">
              <CalendarDays className="me-2 size-4" />
              {t('nav.leaves')}
              <ChevronDown className="ms-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem asChild>
              <Link href={`/employees/${employeeId}/leaves/add`}>
                {t('leaves_page.add_leave')}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/employees/${employeeId}/leaves`}>
                {t('leaves_page.all_leaves')} {leaves ? `(${leaves.length})` : ''}
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-yellow-500 text-white hover:bg-yellow-600">
              <Cog className="me-2 size-4" />
              {t('employees_page.view_page.permissions')}
              <ChevronDown className="ms-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem asChild>
              <Link href={`/employees/permissions/${employeeId}/view`}>
                {t('employees_page.view_page.user_permissions')}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={`/employees/permissions/${employeeId}`}>
                {t('employees_page.view_page.manage_permissions')}
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
