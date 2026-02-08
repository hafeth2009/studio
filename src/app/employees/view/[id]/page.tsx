'use client';

import { useFirestore, useDoc, useMemoFirebase, deleteDocumentNonBlocking, WithId } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import {
  Home,
  LoaderCircle,
  FilePen,
  Trash2,
  Building,
  MapPin,
  Calendar,
  Hourglass,
  Tag,
  List,
  CheckCircle,
  Wrench,
  Printer,
  FileText,
  BookUser,
  Shield,
  Key,
  GraduationCap,
  Paperclip,
  GitBranch,
  Mail,
  CreditCard,
  HeartPulse,
  Car,
  User,
  CircleDollarSign,
  Briefcase,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { Measurement } from '@/app/projects/page';
import { ProgressCircle } from '@/components/ui/progress-circle';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

function DetailItem({ label, value, icon }: { label: string; value?: string | number | null; icon?: React.ElementType }) {
    const Icon = icon;
    if (!value && typeof value !== 'number') return null;
    return (
      <div className="flex items-start gap-2">
        {Icon && <Icon className="size-4 text-muted-foreground mt-1" />}
        <div className="grid gap-1">
          <p className="text-sm font-semibold">{label}</p>
          <p className="text-sm text-muted-foreground">{value}</p>
        </div>
      </div>
    );
  }
  
  const InfoField = ({ label, value }: { label: string; value?: string | number | null }) => (
    <div>
        <p className="text-sm text-muted-foreground">{label}:</p>
        <p className="font-semibold">{value || 'N/A'}</p>
    </div>
  );

export type Employee = {
    nameAr: string;
    nameEn: string;
    employeeNumber?: string;
    dateOfBirth?: string;
    branch: string;
    department: string;
    jobTitle: string;
    team: string;
    nationality: string;
    email?: string;
    phone?: string;
    status: string;
    photoUrl?: string;
    mobile?: string;
    city?: string;
    neighborhood?: string;
    street?: string;
    address?: string;
    identityNumber?: string;
    passportNumber?: string;
    passportExpiryDate?: string;
    insuranceProvider?: string;
    insurancePolicyNumber?: string;
    bankName?: string;
    iban?: string;
  };

export default function ViewEmployeePage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const employeeId = params.id as string;
  
  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading } = useDoc<Employee>(employeeDocRef);

  const handleDelete = async () => {
    if (!employeeDocRef) return;
    if (window.confirm(t('employees_page.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(employeeDocRef);
        toast({
          title: t('employees_page.delete_toast.success_title'),
          description: t('employees_page.delete_toast.success_description'),
        });
        router.push('/employees');
      } catch (error) {
        // Error is handled globally
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('employees_page.view_page.loading')}</span>
      </div>
    );
  }

  if (!employee) {
    return (
        <div className="flex h-64 flex-col items-center justify-center gap-4">
            <p>{t('employees_page.view_page.not_found')}</p>
            <Button asChild>
                <Link href="/employees">{t('employees_page.view_page.back_to_employees')}</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
        <header className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-primary">
                {employee.nameAr} <span className="text-muted-foreground">&raquo;</span> {employee.nameEn}
            </h1>
            <div className="flex items-center gap-2">
                <Button variant="outline" asChild><Link href="/"><Home /></Link></Button>
                <Button variant="outline" asChild><Link href={`/employees/edit/${employeeId}`}><FilePen /></Link></Button>
                <Button variant="outline"><Printer /></Button>
                <Button className="bg-red-500 text-white hover:bg-red-600">{t('nav.leaves')}</Button>
                <Button className="bg-blue-500 text-white hover:bg-blue-600">{t('nav.evaluations')}</Button>
                <Button className="bg-yellow-500 text-white hover:bg-yellow-600">{t('employees_page.view_page.permissions')}</Button>
            </div>
        </header>

      <Card>
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center justify-center md:col-span-1">
                 <Image
                    src={employee.photoUrl || `https://picsum.photos/seed/${employee.id}/200`}
                    alt={employee.nameEn}
                    width={150}
                    height={150}
                    className="rounded-md object-cover border"
                />
            </div>
            <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                <InfoField label={t('employees_page.add_page.form.name_ar')} value={employee.nameAr} />
                <InfoField label={t('employees_page.add_page.form.name_en')} value={employee.nameEn} />
                <InfoField label={t('employees_page.add_page.form.branch')} value={employee.branch} />
                <InfoField label={t('employees_page.add_page.form.department')} value={employee.department} />
                <InfoField label={t('employees_page.add_page.form.team')} value={employee.team} />
                <InfoField label={t('employees_page.add_page.form.job_title')} value={employee.jobTitle} />
            </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="contact" dir={t('dir')}>
        <TabsList className="flex flex-wrap h-auto">
            <TabsTrigger value="contact"><Mail className="me-2"/>{t('employees_page.view_page.tabs.contact')}</TabsTrigger>
            <TabsTrigger value="residence"><FileText className="me-2"/>{t('employees_page.view_page.tabs.residence_id')}</TabsTrigger>
            <TabsTrigger value="passport"><CreditCard className="me-2"/>{t('employees_page.add_page.tabs.passport')}</TabsTrigger>
            <TabsTrigger value="insurance"><HeartPulse className="me-2"/>{t('employees_page.view_page.tabs.insurance_data')}</TabsTrigger>
            <TabsTrigger value="security_card"><Shield className="me-2"/>{t('employees_page.view_page.tabs.industrial_security_card')}</TabsTrigger>
            <TabsTrigger value="license"><Car className="me-2"/>{t('employees_page.view_page.tabs.driving_license')}</TabsTrigger>
            <TabsTrigger value="personal_info"><User className="me-2"/>{t('employees_page.view_page.tabs.personal_info')}</TabsTrigger>
            <TabsTrigger value="financial"><CircleDollarSign className="me-2"/>{t('employees_page.view_page.tabs.financial_info')}</TabsTrigger>
            <TabsTrigger value="job_data"><Briefcase className="me-2"/>{t('employees_page.view_page.tabs.job_data')}</TabsTrigger>
            <TabsTrigger value="certificates"><GraduationCap className="me-2"/>{t('employees_page.view_page.tabs.certificates_courses')}</TabsTrigger>
            <TabsTrigger value="dependents"><Users className="me-2"/>{t('employees_page.view_page.tabs.dependents')}</TabsTrigger>
            <TabsTrigger value="documents"><BookUser className="me-2"/>{t('employees_page.view_page.tabs.important_docs')}</TabsTrigger>
            <TabsTrigger value="attachments"><Paperclip className="me-2"/>{t('employees_page.view_page.tabs.attachments')}</TabsTrigger>
        </TabsList>
        <TabsContent value="contact">
            <Card>
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InfoField label={t('employees_page.add_page.contact.mobile')} value={employee.mobile} />
                    <InfoField label={t('employees_page.add_page.contact.phone')} value={employee.phone} />
                    <InfoField label={t('employees_page.add_page.contact.email')} value={employee.email} />
                    <InfoField label={t('employees_page.add_page.contact.neighborhood')} value={employee.neighborhood} />
                    <InfoField label={t('employees_page.add_page.contact.city')} value={employee.city} />
                    <InfoField label={t('employees_page.add_page.contact.street')} value={employee.street} />
                    <InfoField label={t('employees_page.add_page.contact.address')} value={employee.address} />
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="residence">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="passport">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
         <TabsContent value="insurance">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="security_card">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="license">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
         <TabsContent value="personal_info">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
         <TabsContent value="financial">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="job_data">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="certificates">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="dependents">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="documents">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
        <TabsContent value="attachments">
            <Card><CardContent className="p-6">{t('coming_soon.title')}</CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
