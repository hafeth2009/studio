'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import { useFirestore, useCollection, useMemoFirebase, WithId } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Employee } from '@/app/employees/page';
import { LoaderCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

// Mocking activity data
type EmployeeWithActivity = WithId<Employee> & {
    lastActivityTime: string;
    lastActivitySince: string;
};

export default function ActiveEmployeesPage() {
    const { t, locale, dir } = useLocale();
    const firestore = useFirestore();

    const employeesQuery = useMemoFirebase(
        () => (firestore ? query(collection(firestore, 'employees'), orderBy('nameEn')) : null),
        [firestore]
    );

    const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

    const employeesWithActivity: EmployeeWithActivity[] = (employees && employees.length > 0) ? [{
        ...employees[0],
        id: employees[0].id,
        nameAr: 'عثمان الشريف عثمان الباهي',
        nameEn: 'OSMAN ELSHAREEF OSMAN ALBAHI',
        department: 'اداري',
        jobTitle: 'نائب مدير القسم',
        lastActivityTime: '09:21:37 2026-02-09',
        lastActivitySince: '00:00',
    }] : [];

    const inactiveEmployeesCount = 20;

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold text-primary">
                {t('active_employees_page.title')}
            </h1>

            <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{t('active_employees_page.filters.last_activity_since')}:</span>
                    <Select defaultValue="5_minutes" dir={dir}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="5_minutes">{t('active_employees_page.filters.last_5_minutes')}</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-center gap-2">
                    <Input className="w-auto" placeholder={t('active_employees_page.search')} />
                    <span className="text-sm font-medium">{t('active_employees_page.filters.title')}:</span>
                </div>
            </div>

            <Tabs defaultValue="active" className="w-full">
                <TabsList className="bg-transparent p-0 w-auto gap-4 border-b rounded-none">
                    <TabsTrigger value="active" className="rounded-none bg-transparent p-0 pb-2 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary">
                        {t('active_employees_page.tabs.active')}
                        <Badge variant="secondary" className="ms-2 size-5 justify-center p-0 rounded-full bg-green-600 text-white">{isLoading ? '...' : '1'}</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="inactive" className="rounded-none bg-transparent p-0 pb-2 data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary">
                         {t('active_employees_page.tabs.inactive')}
                         <Badge variant="secondary" className="ms-2 bg-red-100 text-red-800">{inactiveEmployeesCount}</Badge>
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="active">
                    <div className="border rounded-md">
                         <Table>
                            <TableHeader>
                                <TableRow className="bg-muted/10">
                                    <TableHead className="text-right rtl:text-left">{t('active_employees_page.table.name')}</TableHead>
                                    <TableHead className="text-center">{t('active_employees_page.table.department_job_title')}</TableHead>
                                    <TableHead className="text-center">{t('active_employees_page.table.last_activity_time')}</TableHead>
                                    <TableHead className="text-center">{t('active_employees_page.table.last_activity_since')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? (
                                     <TableRow>
                                        <TableCell colSpan={4} className="h-60 text-center text-muted-foreground">
                                            <LoaderCircle className="mx-auto animate-spin" />
                                        </TableCell>
                                    </TableRow>
                                ) : employeesWithActivity.length > 0 ? (
                                    employeesWithActivity.map(employee => (
                                        <TableRow key={employee.id}>
                                            <TableCell>
                                                <div className="flex items-center gap-4 rtl:flex-row-reverse rtl:justify-end">
                                                    <Avatar className="h-12 w-12">
                                                        <AvatarImage src={employee.photoUrl} alt={employee.nameEn} />
                                                        <AvatarFallback>{employee.nameEn?.charAt(0)}</AvatarFallback>
                                                    </Avatar>
                                                    <div className="flex flex-col">
                                                        <Link href={`/employees/view/${employee.id}`} className="font-medium text-primary hover:underline">{employee.nameAr}</Link>
                                                        <span className="text-sm text-muted-foreground">{employee.nameEn}</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center">
                                                 <div className="flex flex-col">
                                                    <span className="font-medium">{employee.department}</span>
                                                    <span className="text-sm text-muted-foreground">{employee.jobTitle}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center">{employee.lastActivityTime}</TableCell>
                                            <TableCell className="text-center">{employee.lastActivitySince}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                     <TableRow>
                                        <TableCell colSpan={4} className="h-60 text-center text-muted-foreground">
                                            {t('employees_page.no_data')}
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </TabsContent>
                 <TabsContent value="inactive">
                     <div className="border rounded-md">
                        <div className="p-12 text-center text-muted-foreground">
                             {t('employees_page.no_data')}
                        </div>
                    </div>
                 </TabsContent>
            </Tabs>
        </div>
    )
}
