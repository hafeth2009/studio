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
  Mail,
  Phone,
  Briefcase,
  Users,
  MapPin,
  FilePen,
  Trash2,
  Sparkles,
  Fingerprint,
  Building,
  Globe,
  Contact,
  Calendar,
  CreditCard,
  HeartPulse,
  CircleDollarSign,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { getQualificationSummary } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

function DetailItem({ label, value, icon }: { label: string; value?: string | number | null; icon: React.ElementType }) {
    const Icon = icon;
    if (!value && typeof value !== 'number') return null;
    return (
      <div className="flex items-start gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="font-semibold">{value}</p>
        </div>
      </div>
    );
  }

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
  
  const [summary, setSummary] = React.useState('');
  const [isLoadingSummary, setIsLoadingSummary] = React.useState(false);

  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading } = useDoc<Employee>(employeeDocRef);

  const handleGenerateSummary = async () => {
    setIsLoadingSummary(true);
    setSummary('');
    const result = await getQualificationSummary(employeeId);
    setIsLoadingSummary(false);

    if (result.success && result.summary) {
      setSummary(result.summary);
      toast({
        title: t('employees_page.view_page.toast.summary_success_title'),
        description: t('employees_page.view_page.toast.summary_success_description'),
      });
    } else {
      toast({
        variant: 'destructive',
        title: t('employees_page.view_page.toast.summary_error_title'),
        description: result.error,
      });
    }
  };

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
    <div className="flex flex-col gap-6">
      <header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="flex items-center gap-2">
                  <Home className="size-4" />
                  {t('nav.main_screen')}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/employees">{t('nav.employees')}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{employee.nameAr}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <Card>
        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
             <Image
                src={employee.photoUrl || `https://picsum.photos/seed/${employee.id}/200`}
                alt={employee.nameEn}
                width={128}
                height={128}
                className="rounded-full object-cover size-32 border-4 border-muted"
            />
            <div className="flex-1 text-center md:text-start">
                <Badge variant={employee.status === 'Active' ? 'default' : 'secondary'} className="mb-2">{employee.status}</Badge>
                <h1 className="text-3xl font-bold font-headline">{employee.nameAr}</h1>
                <p className="text-lg text-muted-foreground">{employee.nameEn}</p>
                <p className="text-lg text-primary font-medium">{employee.jobTitle}</p>
                {employee.employeeNumber && <p className="text-sm text-muted-foreground">#{employee.employeeNumber}</p>}
            </div>
             <div className="flex w-full shrink-0 flex-col gap-2 md:w-auto">
                <Button asChild>
                    <Link href={`/employees/edit/${employee.id}`}>
                        <FilePen className="me-2"/>
                        {t('employees_page.view_page.edit_button')}
                    </Link>
                </Button>
                <Button variant="destructive" onClick={handleDelete}>
                    <Trash2 className="me-2"/>
                    {t('employees_page.view_page.delete_button')}
                </Button>
            </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="job_info">
        <TabsList className="grid w-full grid-cols-1 md:w-auto md:grid-cols-5">
            <TabsTrigger value="job_info"><Briefcase className="me-2"/>{t('employees_page.view_page.tabs.job_data')}</TabsTrigger>
            <TabsTrigger value="contact"><Contact className="me-2"/>{t('employees_page.view_page.tabs.contact')}</TabsTrigger>
            <TabsTrigger value="identity"><Fingerprint className="me-2"/>{t('employees_page.view_page.tabs.identity_docs')}</TabsTrigger>
            <TabsTrigger value="passport"><CreditCard className="me-2"/>{t('employees_page.add_page.tabs.passport')}</TabsTrigger>
            <TabsTrigger value="financial"><CircleDollarSign className="me-2"/>{t('employees_page.add_page.tabs.financial_info')}</TabsTrigger>
        </TabsList>
        <TabsContent value="job_info">
            <Card>
                 <CardHeader>
                    <CardTitle>{t('employees_page.view_page.job_info_title')}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <DetailItem label={t('employees_page.add_page.form.branch')} value={employee.branch} icon={Building} />
                    <DetailItem label={t('employees_page.add_page.form.department')} value={employee.department} icon={Briefcase} />
                    <DetailItem label={t('employees_page.add_page.form.team')} value={employee.team} icon={Users} />
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="contact">
            <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.view_page.contact_info_title')}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <DetailItem label={t('employees_page.add_page.contact.mobile')} value={employee.mobile} icon={Phone} />
                    <DetailItem label={t('employees_page.add_page.contact.phone')} value={employee.phone} icon={Phone} />
                    <DetailItem label={t('employees_page.add_page.contact.email')} value={employee.email} icon={Mail} />
                    <DetailItem label={t('employees_page.add_page.contact.city')} value={employee.city} icon={MapPin} />
                    <DetailItem label={t('employees_page.add_page.contact.neighborhood')} value={employee.neighborhood} icon={MapPin} />
                    <DetailItem label={t('employees_page.add_page.contact.street')} value={employee.street} icon={MapPin} />
                    <DetailItem label={t('employees_page.add_page.contact.address')} value={employee.address} icon={MapPin} />
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="identity">
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>{t('employees_page.view_page.identity_info_title')}</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <DetailItem label={t('employees_page.add_page.form.identity_number')} value={employee.identityNumber} icon={Fingerprint} />
                        <DetailItem label={t('employees_page.add_page.form.nationality')} value={employee.nationality} icon={Globe} />
                        <DetailItem label={t('auth.dob_label')} value={employee.dateOfBirth} icon={Calendar} />
                        <DetailItem label={t('employees_page.add_page.insurance.provider')} value={employee.insuranceProvider} icon={HeartPulse} />
                        <DetailItem label={t('employees_page.add_page.insurance.policy_number')} value={employee.insurancePolicyNumber} icon={HeartPulse} />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">{t('employees_page.view_page.ai_summary_title')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button onClick={handleGenerateSummary} disabled={isLoadingSummary}>
                            {isLoadingSummary ? (
                                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            {isLoadingSummary ? t('employees_page.view_page.generating_summary') : t('employees_page.view_page.generate_summary')}
                        </Button>

                        {summary && (
                        <Alert>
                            <Sparkles className="h-4 w-4" />
                            <AlertTitle className="font-headline">{t('employees_page.view_page.ai_summary_title')}</AlertTitle>
                            <AlertDescription className="font-code whitespace-pre-wrap text-sm">
                            {summary}
                            </AlertDescription>
                        </Alert>
                        )}
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
         <TabsContent value="passport">
            <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.add_page.tabs.passport')}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <DetailItem label={t('employees_page.add_page.passport.number')} value={employee.passportNumber} icon={CreditCard} />
                    <DetailItem label={t('employees_page.add_page.passport.expiry')} value={employee.passportExpiryDate} icon={Calendar} />
                </CardContent>
            </Card>
        </TabsContent>
         <TabsContent value="financial">
            <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.add_page.tabs.financial_info')}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <DetailItem label={t('employees_page.add_page.financial.bank_name')} value={employee.bankName} icon={Building} />
                    <DetailItem label={t('employees_page.add_page.financial.iban')} value={employee.iban} icon={CreditCard} />
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

    