'use client';

import {
  Card,
  CardContent,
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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/hooks/use-locale';
import { attendanceRecords } from '@/lib/data';
import { FilePen, PlusCircle, Printer, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function AttendancePage() {
  const { t, locale } = useLocale();

  const getStatusVariant = (status: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (status) {
      case 'Present':
        return 'default';
      case 'Late':
        return 'secondary';
      case 'Absent':
        return 'destructive';
      case 'On Leave':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
          {t('attendance_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Printer className="me-2" />
            {t('attendance_page.print')}
          </Button>
          <Button asChild>
            <Link href="/attendance/add">
              <PlusCircle className="me-2" />
              {t('attendance_page.add_record')}
            </Link>
          </Button>
        </div>
      </header>

      <Card>
        <CardHeader>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            <Input placeholder={t('attendance_page.filters.employee_name')} />
            <Input type="date" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('attendance_page.filters.department')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('attendance_page.filters.all')}</SelectItem>
                <SelectItem value="admin">اداري</SelectItem>
                <SelectItem value="ground">ارضي</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder={t('attendance_page.filters.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('attendance_page.filters.all')}</SelectItem>
                <SelectItem value="present">{t('attendance_page.statuses.present')}</SelectItem>
                <SelectItem value="absent">{t('attendance_page.statuses.absent')}</SelectItem>
                <SelectItem value="late">{t('attendance_page.statuses.late')}</SelectItem>
                <SelectItem value="on_leave">{t('attendance_page.statuses.on_leave')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('attendance_page.table.employee')}</TableHead>
                <TableHead>{t('attendance_page.table.date')}</TableHead>
                <TableHead>{t('attendance_page.table.check_in')}</TableHead>
                <TableHead>{t('attendance_page.table.check_out')}</TableHead>
                <TableHead>{t('attendance_page.table.status')}</TableHead>
                <TableHead>{t('attendance_page.table.notes')}</TableHead>
                <TableHead className="text-right">{t('attendance_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">
                    {locale === 'ar' ? record.employeeNameAr : record.employeeNameEn}
                  </TableCell>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.checkIn || '---'}</TableCell>
                  <TableCell>{record.checkOut || '---'}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(record.status)}>
                      {t(`attendance_page.statuses.${record.status.toLowerCase().replace(' ', '_')}` as any)}
                    </Badge>
                  </TableCell>
                  <TableCell>{record.notes || ''}</TableCell>
                  <TableCell className="text-right">
                     <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <FilePen className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
