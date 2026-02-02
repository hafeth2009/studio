'use client';

import {
  Card,
  CardContent,
  CardHeader,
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
import { FilePen, PlusCircle, Printer, Trash2, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import React from 'react';
import { useToast } from '@/hooks/use-toast';


export type AttendanceRecord = {
    employeeId: string;
    date: string;
    checkIn?: string;
    checkOut?: string;
    status: 'Present' | 'Absent' | 'Late' | 'On Leave';
    notes?: string;
};

export type Employee = {
    nameAr: string;
    nameEn: string;
};


export default function AttendancePage() {
  const { t, locale } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const attendanceQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'attendance'), orderBy('date', 'desc')) : null, [firestore]);
  const { data: attendance, isLoading: isLoadingAttendance } = useCollection<AttendanceRecord>(attendanceQuery);

  const employeesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'employees') : null, [firestore]);
  const { data: employees, isLoading: isLoadingEmployees } = useCollection<Employee>(employeesQuery);

  const employeeMap = React.useMemo(() => {
    if (!employees) return new Map<string, Employee>();
    return new Map(employees.map(e => [e.id, e]));
  }, [employees]);

  const isLoading = isLoadingAttendance || isLoadingEmployees;

  const handleDelete = (recordId: string) => {
    if (!firestore) return;
    if (window.confirm(t('attendance_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'attendance', recordId));
      toast({
        title: t('attendance_page.delete_toast.success_title'),
        description: t('attendance_page.delete_toast.success_description'),
      });
    }
  };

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
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} className="h-60 text-center">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : attendance && attendance.length > 0 ? (
                attendance.map((record) => {
                  const employee = employeeMap.get(record.employeeId);
                  return (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">
                        {employee ? (locale === 'ar' ? employee.nameAr : employee.nameEn) : '...'}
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
                            <Button asChild variant="ghost" size="icon">
                              <Link href={`/attendance/edit/${record.id}`}>
                                <FilePen className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                              onClick={() => handleDelete(record.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                    <TableCell
                    colSpan={7}
                    className="h-60 text-center text-muted-foreground"
                  >
                    {t('projects_page.no_data')}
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
