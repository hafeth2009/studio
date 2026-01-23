'use client';

import {
  Card,
  CardContent,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import { branches } from '@/lib/data';

export default function CompanyBranchesPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('company_branches_page.title')}
      </h1>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>{t('company_branches_page.table.branch_name')}</TableHead>
                <TableHead>{t('company_branches_page.table.city')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {branches.map((branch) => (
                <TableRow key={branch.id}>
                  <TableCell>{branch.name}</TableCell>
                  <TableCell>{branch.city}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
