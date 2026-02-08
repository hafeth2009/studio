'use client';

import React, { useState } from 'react';
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, PlusCircle, FilePen, Trash2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import dayjs from 'dayjs';

const certificateSchema = z.object({
  degree: z.string().min(1, 'Degree is required'),
  issuer: z.string().min(1, 'Issuer is required'),
  startDate: z.string().optional(),
  endDate: z.string().min(1, 'End date is required'),
  grade: z.string().optional(),
});

type CertificateFormData = z.infer<typeof certificateSchema>;

export type Certificate = CertificateFormData & {
  id: string;
};

function CertificateDialog({ employeeId, certificate, onFinished, children }: { employeeId: string; certificate?: Certificate; onFinished: () => void; children: React.ReactNode }) {
    const { t } = useLocale();
    const firestore = useFirestore();
    const { toast } = useToast();
    const isEditMode = !!certificate;

    const form = useForm<CertificateFormData>({
        resolver: zodResolver(certificateSchema),
        defaultValues: certificate ? {
            ...certificate,
            startDate: certificate.startDate ? dayjs(certificate.startDate).format('YYYY-MM-DD') : '',
            endDate: certificate.endDate ? dayjs(certificate.endDate).format('YYYY-MM-DD') : '',
        } : {
            degree: '',
            issuer: '',
            startDate: '',
            endDate: '',
            grade: '',
        },
    });

    const onSubmit = async (values: CertificateFormData) => {
        if (!firestore) return;
        
        const dataToSave = {
            ...values,
            employeeId,
        };

        try {
            if (isEditMode && certificate) {
                await setDocumentNonBlocking(doc(firestore, `employees/${employeeId}/certificates`, certificate.id), dataToSave);
            } else {
                await addDocumentNonBlocking(collection(firestore, `employees/${employeeId}/certificates`), dataToSave);
            }

            toast({
                title: isEditMode ? t('employees_page.certificates_tab.toast.edit_success_title') : t('employees_page.certificates_tab.toast.add_success_title'),
            });
            onFinished();
            form.reset();

        } catch (error) {
            console.error("Error saving certificate:", error);
            toast({
                variant: "destructive",
                title: t('employees_page.certificates_tab.toast.error_title'),
            });
        }
    };

    return (
        <Dialog onOpenChange={(open) => !open && onFinished()}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isEditMode ? t('employees_page.certificates_tab.edit_title') : t('employees_page.certificates_tab.add_title')}</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField control={form.control} name="degree" render={({ field }) => (
                            <FormItem><FormLabel>{t('employees_page.certificates_tab.form.degree')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="issuer" render={({ field }) => (
                            <FormItem><FormLabel>{t('employees_page.certificates_tab.form.issuer')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="startDate" render={({ field }) => (
                            <FormItem><FormLabel>{t('employees_page.certificates_tab.form.start_date')}</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="endDate" render={({ field }) => (
                            <FormItem><FormLabel>{t('employees_page.certificates_tab.form.end_date')}</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        </div>
                        <FormField control={form.control} name="grade" render={({ field }) => (
                            <FormItem><FormLabel>{t('employees_page.certificates_tab.form.grade')}</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                         <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="secondary">{t('edit_page.form.cancel_button')}</Button>
                            </DialogClose>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                                {t('edit_page.form.save_button')}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

export function CertificatesTab({ employeeId }: { employeeId: string }) {
    const { t } = useLocale();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [editingCertificate, setEditingCertificate] = useState<Certificate | undefined>(undefined);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);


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
                 <CertificateDialog employeeId={employeeId} onFinished={() => setIsAddDialogOpen(false)}>
                    <Button size="sm">
                        <PlusCircle className="me-2" />
                        {t('employees_page.certificates_tab.add_button')}
                    </Button>
                </CertificateDialog>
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
                                            <CertificateDialog employeeId={employeeId} certificate={cert} onFinished={() => setEditingCertificate(undefined)}>
                                                <Button variant="ghost" size="icon"><FilePen className="size-4" /></Button>
                                            </CertificateDialog>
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
    