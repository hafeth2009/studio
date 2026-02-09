'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import dayjs from 'dayjs';
import { LoaderCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type Employee = {
    id: string;
    nameAr: string;
    passportExpiryDate?: string;
    identityExpiryDate?: string;
    licenseExpiryDate?: string;
};

type ExpiryDateField = 'passportExpiryDate' | 'identityExpiryDate' | 'licenseExpiryDate';


function ExpiredItemsList({ title, employees, isLoading, noItemsMessage, dateField }: { title: string; employees: Employee[] | null; isLoading: boolean; noItemsMessage: string; dateField: ExpiryDateField }) {
    const { t } = useLocale();

    if (isLoading) {
        return (
            <div className="flex h-48 items-center justify-center">
                <LoaderCircle className="animate-spin" />
            </div>
        );
    }
    
    if (!employees || employees.length === 0) {
        return <p className="p-4 text-center text-sm text-muted-foreground">{noItemsMessage}</p>;
    }

    return (
        <ScrollArea className="h-48">
            <ul className="space-y-2 p-2">
                {employees.map(employee => (
                    <li key={employee.id} className="text-sm">
                        <Link href={`/employees/view/${employee.id}`} className="hover:underline">
                            [{employee[dateField]}] {employee.nameAr}
                        </Link>
                    </li>
                ))}
            </ul>
        </ScrollArea>
    );
}

function ExpiredPassportList() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const today = dayjs().format('YYYY-MM-DD');
    const employeesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'employees'), where('passportExpiryDate', '<', today)) : null,
        [firestore, today]
    );
    const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

    return <ExpiredItemsList 
        title="Expired Passports" 
        employees={employees} 
        isLoading={isLoading} 
        noItemsMessage={t('dashboard.alerts.no_expired_passports')} 
        dateField="passportExpiryDate" 
    />;
}

function ExpiredResidenceList() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const today = dayjs().format('YYYY-MM-DD');
    const employeesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'employees'), where('identityExpiryDate', '<', today)) : null,
        [firestore, today]
    );
    const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

    return <ExpiredItemsList 
        title="Expired Residence" 
        employees={employees} 
        isLoading={isLoading} 
        noItemsMessage={t('dashboard.alerts.no_expired_residences')} 
        dateField="identityExpiryDate"
    />;
}

function ExpiredLicenseList() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const today = dayjs().format('YYYY-MM-DD');
    const employeesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'employees'), where('licenseExpiryDate', '<', today)) : null,
        [firestore, today]
    );
    const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

    return <ExpiredItemsList 
        title={t('dashboard.alerts.expired_license')}
        employees={employees} 
        isLoading={isLoading} 
        noItemsMessage={t('dashboard.alerts.no_expired_licenses')}
        dateField="licenseExpiryDate"
    />;
}


export function ExpiryAlerts() {
    const { t } = useLocale();

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
                <CardHeader className="bg-muted/50 p-3">
                    <CardTitle className="text-base">{t('dashboard.alerts.expired_residence')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <ExpiredResidenceList />
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="bg-muted/50 p-3">
                    <CardTitle className="text-base">{t('dashboard.alerts.expired_passport')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <ExpiredPassportList />
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="bg-muted/50 p-3">
                    <CardTitle className="text-base">{t('dashboard.alerts.expired_license')}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <ExpiredLicenseList />
                </CardContent>
            </Card>
        </div>
    );
}
