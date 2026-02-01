'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import { Plus, Printer } from 'lucide-react';
import Link from 'next/link';

export default function CovenantsPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('covenants_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Printer className="me-2" />
            {t('covenants_page.print')}
          </Button>
          <Button variant="secondary">
            {t('covenants_page.covenants_by_employee')}
          </Button>
          <Button asChild className="bg-green-600 text-white hover:bg-green-700">
            <Link href="/covenants/add">
              <Plus className="me-2" />
              {t('covenants_page.add_covenant')}
            </Link>
          </Button>
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            {t('covenants_page.handover_covenant')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <label htmlFor="employee-select" className="text-sm font-medium">
              {t('covenants_page.recipient_employee')}:
            </label>
            <div className="flex w-full max-w-sm items-center gap-1">
              <Select dir="rtl">
                <SelectTrigger id="employee-select">
                  <SelectValue
                    placeholder={t(
                      'covenants_page.select_employee_placeholder'
                    )}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EMP001">
                    علي محمد علي باسودان
                  </SelectItem>
                  <SelectItem value="EMP002">
                    عبدالعزيز محمد إبراهيم الناصر
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button size="icon" variant="outline">
                <Plus className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('covenants_page.table_code')}</TableHead>
                <TableHead>{t('covenants_page.table_name')}</TableHead>
                <TableHead>{t('covenants_page.table_unit')}</TableHead>
                <TableHead>{t('covenants_page.table_quantity')}</TableHead>
                <TableHead>{t('covenants_page.table_price')}</TableHead>
                <TableHead>{t('covenants_page.table_total')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Table body will be empty for now as per the image */}
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  {t('covenants_page.no_items')}
                </TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={5} className="text-right font-bold">
                  {t('covenants_page.table_total')}
                </TableCell>
                <TableCell className="font-bold">0</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
