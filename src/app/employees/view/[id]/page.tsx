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
  Mail,
  CreditCard,
  HeartPulse,
  Car,
  User,
  CircleDollarSign,
  Briefcase,
  Users,
  FileText,
  BookUser,
  Paperclip,
  Shield,
  GraduationCap,
  ChevronDown,
  Printer
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';


const InfoRow = ({ label, value }: { label: string; value?: string | number | null }) => {
    if (!value && value !== 0 && typeof value !== 'string') {
        return (
            <div className="flex justify-between border-b border-dotted py-3 text-sm">
                <span className="text-muted-foreground">{label}:</span>
                <span className="font-semibold text-muted-foreground">--</span>
            </div>
        );
    }
    return (
        <div className="flex justify-between border-b border-dotted py-3 text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-semibold">{value}</span>
        </div>
    );
};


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
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="outline">{t('employees_page.view_page.print')} <ChevronDown className="ms-2 size-4" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent><DropdownMenuItem>...</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button className="bg-red-500 text-white hover:bg-red-600">{t('nav.leaves')} <ChevronDown className="ms-2 size-4" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent><DropdownMenuItem>...</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
                <DropdownMenuTrigger asChild><Button className="bg-blue-500 text-white hover:bg-blue-600">{t('nav.evaluations')} <ChevronDown className="ms-2 size-4" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent><DropdownMenuItem>...</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
                <DropdownMenuTrigger asChild><Button className="bg-yellow-500 text-white hover:bg-yellow-600">{t('employees_page.view_page.permissions')} <ChevronDown className="ms-2 size-4" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent><DropdownMenuItem>...</DropdownMenuItem></DropdownMenuContent>
            </DropdownMenu>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3">
             <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-dotted py-2">
                    <span className="font-semibold">{t('employees_page.add_page.form.name_ar')}:</span>
                    <span>{employee.nameAr}</span>
                </div>
                 <div className="flex justify-between border-b border-dotted py-2">
                    <span className="font-semibold">{t('employees_page.add_page.form.name_en')}:</span>
                    <span>{employee.nameEn}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-8 border-b border-dotted py-2">
                    <div className="flex justify-between">
                         <span className="font-semibold">{t('employees_page.add_page.form.branch')}:</span>
                         <span>{employee.branch}</span>
                    </div>
                     <div className="flex justify-between">
                         <span className="font-semibold">{t('employees_page.add_page.form.team_name')}:</span>
                         <span>{employee.team || '--'}</span>
                    </div>
                </div>
                 <div className="grid grid-cols-2 gap-x-8 border-b border-dotted py-2">
                    <div className="flex justify-between">
                         <span className="font-semibold">{t('employees_page.add_page.form.department')}:</span>
                         <span>{employee.department}</span>
                    </div>
                     <div className="flex justify-between">
                         <span className="font-semibold">{t('employees_page.add_page.form.job_title')}:</span>
                         <span>{employee.jobTitle}</span>
                    </div>
                </div>
            </div>
        </div>
        <div className="flex items-start justify-center">
            <Image
                src={employee.photoUrl || `https://picsum.photos/seed/${employee.id}/200`}
                alt={employee.nameEn}
                width={130}
                height={150}
                className="rounded-md object-cover border"
            />
        </div>
      </div>
      
      <Tabs defaultValue="contact" dir={t('dir')}>
        <TabsList className="flex h-auto flex-wrap justify-start border-b-2 rounded-none bg-transparent p-0">
            <TabsTrigger value="contact" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><Mail className="me-2"/>{t('employees_page.view_page.tabs.contact')}</TabsTrigger>
            <TabsTrigger value="residence" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><FileText className="me-2"/>{t('employees_page.view_page.tabs.residence_id')}</TabsTrigger>
            <TabsTrigger value="passport" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><CreditCard className="me-2"/>{t('employees_page.add_page.tabs.passport')}</TabsTrigger>
            <TabsTrigger value="insurance" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><HeartPulse className="me-2"/>{t('employees_page.view_page.tabs.insurance_data')}</TabsTrigger>
            <TabsTrigger value="security_card" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><Shield className="me-2"/>{t('employees_page.view_page.tabs.industrial_security_card')}</TabsTrigger>
            <TabsTrigger value="license" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><Car className="me-2"/>{t('employees_page.view_page.tabs.driving_license')}</TabsTrigger>
            <TabsTrigger value="personal_info" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><User className="me-2"/>{t('employees_page.view_page.tabs.personal_info')}</TabsTrigger>
            <TabsTrigger value="financial" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><CircleDollarSign className="me-2"/>{t('employees_page.view_page.tabs.financial_info')}</TabsTrigger>
            <TabsTrigger value="job_data" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><Briefcase className="me-2"/>{t('employees_page.view_page.tabs.job_data')}</TabsTrigger>
            <TabsTrigger value="certificates" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><GraduationCap className="me-2"/>{t('employees_page.view_page.tabs.certificates_courses')}</TabsTrigger>
            <TabsTrigger value="dependents" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><Users className="me-2"/>{t('employees_page.view_page.tabs.dependents')}</TabsTrigger>
            <TabsTrigger value="documents" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><BookUser className="me-2"/>{t('employees_page.view_page.tabs.important_docs')}</TabsTrigger>
            <TabsTrigger value="attachments" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"><Paperclip className="me-2"/>{t('employees_page.view_page.tabs.attachments')}</TabsTrigger>
        </TabsList>
        <div className="border border-t-0 rounded-b-md p-4">
            <TabsContent value="contact">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                    <InfoRow label={t('employees_page.add_page.contact.mobile')} value={employee.mobile} />
                    <InfoRow label={t('employees_page.add_page.contact.phone')} value={employee.phone} />
                    <InfoRow label={t('employees_page.add_page.contact.email')} value={employee.email} />
                    <InfoRow label={t('employees_page.add_page.contact.neighborhood')} value={employee.neighborhood} />
                    <InfoRow label={t('employees_page.add_page.contact.city')} value={employee.city} />
                    <InfoRow label={t('employees_page.add_page.contact.address')} value={employee.address} />
                    <InfoRow label={t('employees_page.add_page.contact.street')} value={employee.street} />
                </div>
            </TabsContent>
            <TabsContent value="residence"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="passport"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="insurance"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="security_card"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="license"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="personal_info"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="financial"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="job_data"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="certificates"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="dependents"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="documents"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="attachments"><p>{t('coming_soon.title')}</p></TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
