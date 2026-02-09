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
import { Card, CardContent } from '@/components/ui/card';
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
    const { t, locale } = useLocale();
    const firestore = useFirestore();

    const employeesQuery = useMemoFirebase(
        () => (firestore ? query(collection(firestore, 'employees'), orderBy('nameEn')) : null),
        [firestore]
    );

    const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

    const employeesWithActivity: EmployeeWithActivity[] = (employees || []).map((emp, index) => ({
        ...emp,
        lastActivityTime: '2026-02-09 09:21:37', // Mock data
        lastActivitySince: '00:00' // Mock data
    }));

    return (
        <div className="flex flex-col gap-6">
            <h1 className="font-headline text-2xl font-semibold text-primary">
                {t('active_employees_page.title')}
            </h1>

            <Card>
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <span className="text-sm font-medium">{t('active_employees_page.filters.last_activity_since')}:</span>
                            <Select defaultValue="5_minutes">
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="5_minutes">{t('active_employees_page.filters.last_5_minutes')}</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{t('active_employees_page.search')}:</span>
                            <Input className="w-auto" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="active" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                    <TabsTrigger value="active">
                        {t('active_employees_page.tabs.active')}
                        <Badge variant="secondary" className="ms-2 bg-green-200 text-green-900">{isLoading ? '...' : employeesWithActivity.length}</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="inactive">
                         {t('active_employees_page.tabs.inactive')}
                         <Badge variant="secondary" className="ms-2">0</Badge>
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="active">
                    <Card>
                        <CardContent className="p-0">
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>{t('active_employees_page.table.name')}</TableHead>
                                        <TableHead>{t('active_employees_page.table.department_job_title')}</TableHead>
                                        <TableHead>{t('active_employees_page.table.last_activity_time')}</TableHead>
                                        <TableHead>{t('active_employees_page.table.last_activity_since')}</TableHead>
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
                                                    <div className="flex items-center gap-4">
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
                                                <TableCell>
                                                     <div className="flex flex-col">
                                                        <span className="font-medium">{employee.department}</span>
                                                        <span className="text-sm text-muted-foreground">{employee.jobTitle}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{employee.lastActivityTime}</TableCell>
                                                <TableCell>{employee.lastActivitySince}</TableCell>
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
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="inactive">
                     <Card>
                        <CardContent className="p-12 text-center text-muted-foreground">
                             {t('employees_page.no_data')}
                        </CardContent>
                    </Card>
                 </TabsContent>
            </Tabs>
        </div>
    )
}
