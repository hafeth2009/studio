'use client';

import React from 'react';
import { useFirestore, useCollection, useMemoFirebase, deleteDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, PlusCircle, FilePen, Trash2 } from 'lucide-react';
import Link from 'next/link';

export type Certificate = {
  id: string;
  degree: string;
  issuer: string;
  startDate?: string;
  endDate: string;
  grade?: string;
};


export function CertificatesTab({ employeeId }: { employeeId: string }) {
    const { t } = useLocale();
    const firestore = useFirestore();
    const { toast } = useToast();

    const certificatesQuery = useMemoFirebase(
        () => firestore ? query(collection(firestore, `employees/${employeeId}/certificates`), orderBy('endDate', 'desc')) : null,
        [firestore, employeeId]
    );
    const { data: certificates, isLoading } = useCollection<Certificate>(certificatesQuery);

    const handleDelete = async (certificateId: string) => {
        if (!firestore) return;
        if (window.confirm(t('employees_page.certificates_tab.delete_confirm'))) {
            try {
                await deleteDocumentNonBlocking(doc(firestore, `employees/${employeeId}/certificates`, certificateId));
                toast({ title: t('employees_page.certificates_tab.toast.delete_success_title') });
            } catch (error) {
                console.error("Error deleting certificate: ", error);
                toast({ variant: "destructive", title: t('employees_page.certificates_tab.toast.error_title') });
            }
        }
    };
    
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{t('employees_page.view_page.tabs.certificates_courses')}</CardTitle>
                 <Button asChild size="sm">
                    <Link href={`/employees/${employeeId}/certificates/add`}>
                        <PlusCircle className="me-2" />
                        {t('employees_page.certificates_tab.add_button')}
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>{t('employees_page.certificates_tab.table.degree')}</TableHead>
                            <TableHead>{t('employees_page.certificates_tab.table.issuer')}</TableHead>
                            <TableHead>{t('employees_page.certificates_tab.table.end_date')}</TableHead>
                            <TableHead>{t('employees_page.certificates_tab.table.grade')}</TableHead>
                            <TableHead className="w-24 text-center">{t('employees_page.table.actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow><TableCell colSpan={5} className="h-24 text-center"><LoaderCircle className="mx-auto animate-spin" /></TableCell></TableRow>
                        ) : certificates && certificates.length > 0 ? (
                            certificates.map(cert => (
                                <TableRow key={cert.id}>
                                    <TableCell>{cert.degree}</TableCell>
                                    <TableCell>{cert.issuer}</TableCell>
                                    <TableCell>{cert.endDate}</TableCell>
                                    <TableCell>{cert.grade}</TableCell>
                                    <TableCell className="text-center">
                                         <div className="flex justify-center gap-1">
                                            <Button asChild variant="ghost" size="icon">
                                                <Link href={`/employees/${employeeId}/certificates/edit/${cert.id}`}>
                                                    <FilePen className="size-4" />
                                                </Link>
                                            </Button>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(cert.id)}><Trash2 className="size-4" /></Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow><TableCell colSpan={5} className="h-24 text-center text-muted-foreground">{t('employees_page.certificates_tab.no_data')}</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
