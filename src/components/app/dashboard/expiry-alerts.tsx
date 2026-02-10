'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import dayjs from 'dayjs';
import { LoaderCircle } from 'lucide-react';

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
            <div className="flex h-full items-center justify-center p-4">
                <LoaderCircle className="animate-spin" />
            </div>
        );
    }
    
    if (!employees || employees.length === 0) {
        return <p className="p-4 text-center text-sm text-muted-foreground">{noItemsMessage}</p>;
    }

    return (
        <ul className="space-y-1 p-2 text-sm">
            {employees.map(employee => (
                <li key={employee.id}>
                    <Link href={`/employees/view/${employee.id}`} className="block p-1 rounded-md hover:bg-muted/50 hover:underline text-primary">
                        [{employee[dateField]}] {employee.nameAr}
                    </Link>
                </li>
            ))}
        </ul>
    );
}

function ExpiredPassportList() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const today = dayjs().format('YYYY-MM-DD');
    const employeesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, 'employees'), where('passportExpiryDate', '<', today), orderBy('passportExpiryDate', 'asc')) : null,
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
        () => firestore ? query(collection(firestore, 'employees'), where('identityExpiryDate', '<', today), orderBy('identityExpiryDate', 'asc')) : null,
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
        () => firestore ? query(collection(firestore, 'employees'), where('licenseExpiryDate', '<', today), orderBy('licenseExpiryDate', 'asc')) : null,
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
        <Card>
            <CardHeader className="bg-muted/20">
                <CardTitle className="font-headline text-lg">{t('dashboard.alerts.title')}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="border-e rtl:border-e-0 rtl:border-s">
                        <h3 className="border-b bg-muted/50 p-2 text-center font-semibold">{t('dashboard.alerts.expired_residence')}</h3>
                        <div className="h-[400px] overflow-y-auto">
                            <ExpiredResidenceList />
                        </div>
                    </div>
                     <div className="border-e rtl:border-e-0 rtl:border-s">
                        <h3 className="border-b bg-muted/50 p-2 text-center font-semibold">{t('dashboard.alerts.expired_passport')}</h3>
                        <div className="h-[400px] overflow-y-auto">
                           <ExpiredPassportList />
                        </div>
                    </div>
                    <div>
                        <h3 className="border-b bg-muted/50 p-2 text-center font-semibold">{t('dashboard.alerts.expired_license')}</h3>
                        <div className="h-[400px] overflow-y-auto">
                            <ExpiredLicenseList />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
