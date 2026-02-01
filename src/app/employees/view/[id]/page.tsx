'use client';

import { useFirestore, useDoc, useMemoFirebase, deleteDocumentNonBlocking } from '@/firebase';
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
  User,
  FilePen,
  Trash2,
  Sparkles,
  Fingerprint,
  Landmark,
  FileText as FileTextIcon,
  Shield,
  Car,
  CircleDollarSign,
  Contact,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import type { Employee } from '@/app/employees/page';
import { getQualificationSummary } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function DetailItem({ label, value, icon }: { label: string; value?: string | null; icon: React.ElementType }) {
    const Icon = icon;
    if (!value) return null;
    return (
      <div className="flex items-start gap-4">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Icon className="size-5" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="font-medium">{value || 'N/A'}</p>
        </div>
      </div>
    );
  }

export default function ViewEmployeePage() {
  const { t, dir } = useLocale();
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
        <CardHeader className="flex flex-col items-start gap-6 sm:flex-row">
            <div className="relative">
                <Image
                    src={employee.photoUrl || `https://picsum.photos/seed/${employee.id}/200`}
                    alt={employee.nameEn}
                    width={128}
                    height={128}
                    className="rounded-lg object-cover"
                />
            </div>
            <div className="flex-1 space-y-1">
                <CardTitle className="text-3xl font-bold text-primary">{employee.nameAr}</CardTitle>
                <CardDescription className="text-lg">{employee.nameEn}</CardDescription>
                <p className="pt-2 text-muted-foreground">{employee.jobTitle}</p>
            </div>
             <div className="flex w-full shrink-0 gap-2 sm:w-auto">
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
        </CardHeader>
      </Card>
      
      <Tabs defaultValue="job" dir={dir}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
            <TabsTrigger value="job"><Briefcase className="me-2" />{t('employees_page.add_page.tabs.job_data')}</TabsTrigger>
            <TabsTrigger value="contact"><Contact className="me-2" />{t('employees_page.add_page.tabs.contact')}</TabsTrigger>
            <TabsTrigger value="residence"><Fingerprint className="me-2" />{t('employees_page.add_page.tabs.residence_id')}</TabsTrigger>
            <TabsTrigger value="passport"><Landmark className="me-2" />{t('employees_page.add_page.tabs.passport')}</TabsTrigger>
            <TabsTrigger value="insurance"><FileTextIcon className="me-2" />{t('employees_page.add_page.tabs.insurance')}</TabsTrigger>
            <TabsTrigger value="security"><Shield className="me-2" />{t('employees_page.add_page.tabs.security_card')}</TabsTrigger>
            <TabsTrigger value="license"><Car className="me-2" />{t('employees_page.add_page.tabs.license')}</TabsTrigger>
            <TabsTrigger value="personal"><User className="me-2" />{t('employees_page.add_page.tabs.personal_info')}</TabsTrigger>
            <TabsTrigger value="financial"><CircleDollarSign className="me-2" />{t('employees_page.add_page.tabs.financial_info')}</TabsTrigger>
        </TabsList>

        <TabsContent value="job">
            <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.view_page.job_info_title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <DetailItem label={t('employees_page.add_page.form.branch')} value={employee.branch} icon={Briefcase} />
                        <DetailItem label={t('employees_page.add_page.form.department')} value={employee.department} icon={Briefcase} />
                        <DetailItem label={t('employees_page.add_page.form.team')} value={employee.team} icon={Users} />
                        <DetailItem label={t('employees_page.filters.status')} value={employee.status} icon={User} />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="contact">
            <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.view_page.contact_info_title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <DetailItem label={t('employees_page.add_page.contact.mobile')} value={employee.mobile} icon={Phone} />
                        <DetailItem label={t('employees_page.add_page.contact.phone')} value={employee.phone} icon={Phone} />
                        <DetailItem label={t('employees_page.add_page.contact.email')} value={employee.email} icon={Mail} />
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <DetailItem label={t('employees_page.add_page.contact.city')} value={employee.city} icon={MapPin} />
                        <DetailItem label={t('employees_page.add_page.contact.neighborhood')} value={employee.neighborhood} icon={MapPin} />
                        <DetailItem label={t('employees_page.add_page.contact.street')} value={employee.street} icon={MapPin} />
                        <DetailItem label={t('employees_page.add_page.contact.address')} value={employee.address} icon={MapPin} />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="residence">
            <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.view_page.identity_info_title')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <DetailItem label={t('employees_page.add_page.form.identity_number')} value={employee.identityNumber} icon={Fingerprint} />
                        <DetailItem label={t('employees_page.add_page.form.nationality')} value={employee.nationality} icon={User} />
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="passport"><Card><CardHeader><CardTitle>{t('employees_page.add_page.tabs.passport')}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{t('coming_soon.description')}</p></CardContent></Card></TabsContent>
        <TabsContent value="insurance"><Card><CardHeader><CardTitle>{t('employees_page.add_page.tabs.insurance')}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{t('coming_soon.description')}</p></CardContent></Card></TabsContent>
        <TabsContent value="security"><Card><CardHeader><CardTitle>{t('employees_page.add_page.tabs.security_card')}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{t('coming_soon.description')}</p></CardContent></Card></TabsContent>
        <TabsContent value="license"><Card><CardHeader><CardTitle>{t('employees_page.add_page.tabs.license')}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{t('coming_soon.description')}</p></CardContent></Card></TabsContent>
        <TabsContent value="personal"><Card><CardHeader><CardTitle>{t('employees_page.add_page.tabs.personal_info')}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{t('coming_soon.description')}</p></CardContent></Card></TabsContent>
        <TabsContent value="financial"><Card><CardHeader><CardTitle>{t('employees_page.add_page.tabs.financial_info')}</CardTitle></CardHeader><CardContent><p className="text-muted-foreground">{t('coming_soon.description')}</p></CardContent></Card></TabsContent>
      </Tabs>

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
  );
}
