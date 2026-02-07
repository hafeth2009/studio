'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import dayjs from 'dayjs';
import { LoaderCircle } from 'lucide-react';

type Employee = {
    id: string;
    nameAr: string;
    passportExpiryDate?: string;
};

function ExpiredPassportList() {
    const { t } = useLocale();
    const firestore = useFirestore();

    const today = dayjs().format('YYYY-MM-DD');
    const employeesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'employees'), where('passportExpiryDate', '<', today)) : null,
        [firestore, today]
    );
    const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

    if (isLoading) {
        return <div className="flex justify-center p-4"><LoaderCircle className="animate-spin" /></div>;
    }

    if (!employees || employees.length === 0) {
        return <p className="p-4 text-center text-muted-foreground">{t('dashboard.alerts.no_expired_passports')}</p>;
    }

    return (
        <div className="overflow-hidden rounded-lg border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{t('employees_page.table.name')}</TableHead>
                        <TableHead>{t('employees_page.add_page.passport.expiry')}</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {employees.map(employee => (
                        <TableRow key={employee.id}>
                            <TableCell>
                                <Link href={`/employees/view/${employee.id}`} className="font-medium text-primary hover:underline">
                                    {employee.nameAr}
                                </Link>
                            </TableCell>
                            <TableCell>{employee.passportExpiryDate}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}


export function ExpiryAlerts() {
  const { t } = useLocale();
  return (
    <Card>
        <CardHeader>
            <CardTitle>{t('dashboard.alerts.title')}</CardTitle>
        </CardHeader>
      <CardContent>
        <Tabs defaultValue="passports">
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="residence">{t('dashboard.alerts.expired_residence')}</TabsTrigger>
            <TabsTrigger value="passports">{t('dashboard.alerts.expired_passport')}</TabsTrigger>
            <TabsTrigger value="license">{t('dashboard.alerts.expired_license')}</TabsTrigger>
          </TabsList>
          <TabsContent value="residence" className="pt-4">
             <div className="overflow-hidden rounded-lg border p-4 text-center text-muted-foreground">{t('coming_soon.description')}</div>
          </TabsContent>
          <TabsContent value="passports" className="pt-4">
            <ExpiredPassportList />
          </TabsContent>
          <TabsContent value="license" className="pt-4">
             <div className="overflow-hidden rounded-lg border p-4 text-center text-muted-foreground">{t('coming_soon.description')}</div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
