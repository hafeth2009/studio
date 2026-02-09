'use client';

import { useFirestore, useDoc, useMemoFirebase, deleteDocumentNonBlocking, WithId, useCollection } from '@/firebase';
import { doc, collection, query } from 'firebase/firestore';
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
  Printer,
  Cog,
  ImageIcon,
  CalendarDays,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { CertificatesTab } from '@/app/employees/components/certificates-tab';
import { Separator } from '@/components/ui/separator';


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
    identityType?: 'id_card' | 'residence_permit';
    identityIssuePlace?: string;
    identityIssueDate?: string;
    identityExpiryDate?: string;
    identityPhotoUrl?: string;
    passportNumber?: string;
    passportIssuePlace?: string;
    passportIssueDate?: string;
    passportExpiryDate?: string;
    passportPhotoUrl1?: string;
    passportPhotoUrl2?: string;
    insuranceProvider?: string;
    insurancePolicyNumber?: string;
    insuranceExpiryDate?: string;
    insurancePhotoUrl?: string;
    licenseType?: string;
    licenseRestrictions?: string;
    licenseIssueDate?: string;
    licenseExpiryDate?: string;
    licensePhotoUrl?: string;
    bankName?: string;
    iban?: string;
    fileNumber?: string;
    hireDate?: string;
    endDate?: string;
    isSeconded?: boolean;
    secondmentEntity?: string;
    username?: string;
    placeOfBirth?: string;
    gender?: 'male' | 'female';
    maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed';
    emergencyContactName?: string;
    emergencyContactPhone?: string;
    securityCardNumber?: string;
    securityCardIssueDate?: string;
    securityCardExpiryDate?: string;
    securityCardPhotoUrl?: string;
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

  const leavesQuery = useMemoFirebase(() => {
    if (!firestore || !employeeId) return null;
    return query(collection(firestore, `employees/${employeeId}/leaves`));
}, [firestore, employeeId]);
const { data: leaves } = useCollection(leavesQuery);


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
              <DropdownMenuTrigger asChild>
                <Button className="bg-rose-600 text-white hover:bg-rose-700">
                  <Star className="me-2 size-4" />
                  {t('nav.evaluations')}
                  <ChevronDown className="ms-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/evaluations/add`}>
                    {t('evaluations_page.add_evaluation')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/evaluations`}>
                    {t('evaluations_page.view_all_evaluations')}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-red-500 text-white hover:bg-red-600">
                  <CalendarDays className="me-2 size-4" />
                  {t('nav.leaves')}
                  <ChevronDown className="ms-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/leaves/add`}>
                    {t('leaves_page.add_leave')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/${employeeId}/leaves`}>
                    {t('leaves_page.all_leaves')} {leaves ? `(${leaves.length})` : ''}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-yellow-500 text-white hover:bg-yellow-600">
                  <Cog className="me-2 size-4" />
                  {t('employees_page.view_page.permissions')}
                  <ChevronDown className="ms-2 size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/permissions/${employeeId}/view`}>
                    {t('employees_page.view_page.user_permissions')}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/employees/permissions/${employeeId}`}>
                    {t('employees_page.view_page.manage_permissions')}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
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
                 <div className="flex justify-between border-b border-dotted py-2">
                    <span className="font-semibold">{t('auth.employee_number_label')}:</span>
                    <span>{employee.employeeNumber || '--'}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-8 border-b border-dotted py-2">
                    <div className="flex justify-between">
                         <span className="font-semibold">{t('employees_page.add_page.form.branch')}:</span>
                         <span>{employee.branch}</span>
                    </div>
                     <div className="flex justify-between">
                         <span className="font-semibold">{t('teams_page.add_page.form.team_name')}:</span>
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
                src={employee.photoUrl || `https://picsum.photos/seed/${employeeId}/200`}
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
            <TabsContent value="residence">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.add_page.tabs.residence_id')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.add_page.residence.type')} value={employee.identityType ? t(`employees_page.add_page.residence.${employee.identityType}` as any) : undefined} />
                            <InfoRow label={t('employees_page.add_page.form.identity_number')} value={employee.identityNumber} />
                            <InfoRow label={t('employees_page.add_page.residence.issue_place')} value={employee.identityIssuePlace} />
                            <InfoRow label={t('employees_page.add_page.residence.issue_date')} value={employee.identityIssueDate} />
                            <InfoRow label={t('employees_page.add_page.residence.expiry_date')} value={employee.identityExpiryDate} />
                            <InfoRow label={t('employees_page.add_page.form.nationality')} value={employee.nationality} />
                        </div>
                         <div>
                            {employee.identityPhotoUrl ? (
                                <Image src={employee.identityPhotoUrl} alt="ID Photo" width={300} height={180} className="rounded-md object-contain border" />
                            ) : (
                                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                    <ImageIcon className="size-16 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="passport">
                 <Card>
                    <CardHeader><CardTitle>{t('employees_page.add_page.tabs.passport')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.add_page.passport.number')} value={employee.passportNumber} />
                            <InfoRow label={t('employees_page.add_page.passport.issue_place')} value={employee.passportIssuePlace} />
                            <InfoRow label={t('employees_page.add_page.passport.issue_date')} value={employee.passportIssueDate} />
                            <InfoRow label={t('employees_page.add_page.passport.expiry')} value={employee.passportExpiryDate} />
                        </div>
                         <div className='space-y-4'>
                            {employee.passportPhotoUrl1 ? (
                                <Image src={employee.passportPhotoUrl1} alt="Passport Photo 1" width={300} height={180} className="rounded-md object-contain border" />
                            ) : (
                                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                    <ImageIcon className="size-16 text-muted-foreground" />
                                </div>
                            )}
                            {employee.passportPhotoUrl2 ? (
                                <Image src={employee.passportPhotoUrl2} alt="Passport Photo 2" width={300} height={180} className="rounded-md object-contain border" />
                            ) : (
                                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                    <ImageIcon className="size-16 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="insurance">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.view_page.tabs.insurance_data')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.add_page.insurance.provider')} value={employee.insuranceProvider} />
                            <InfoRow label={t('employees_page.add_page.insurance.policy_number')} value={employee.insurancePolicyNumber} />
                            <InfoRow label={t('employees_page.add_page.insurance.expiry_date')} value={employee.insuranceExpiryDate} />
                        </div>
                        <div>
                            {employee.insurancePhotoUrl ? (
                                <Image src={employee.insurancePhotoUrl} alt="Insurance Card" width={300} height={180} className="rounded-md object-contain border" />
                            ) : (
                                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                    <ImageIcon className="size-16 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="security_card">
                 <Card>
                    <CardHeader><CardTitle>{t('employees_page.security_card.title')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.security_card.card_number')} value={employee.securityCardNumber} />
                            <InfoRow label={t('employees_page.security_card.issue_date')} value={employee.securityCardIssueDate} />
                            <InfoRow label={t('employees_page.security_card.expiry_date')} value={employee.securityCardExpiryDate} />
                        </div>
                        <div>
                            {employee.securityCardPhotoUrl ? (
                                <Image src={employee.securityCardPhotoUrl} alt={t('employees_page.security_card.photo_alt')} width={300} height={180} className="rounded-md object-contain border" />
                            ) : (
                                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                    <ImageIcon className="size-16 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="license">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.view_page.tabs.driving_license')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.license.type')} value={employee.licenseType} />
                            <InfoRow label={t('employees_page.license.restrictions')} value={employee.licenseRestrictions} />
                            <InfoRow label={t('employees_page.license.issue_date')} value={employee.licenseIssueDate} />
                            <InfoRow label={t('employees_page.license.expiry_date')} value={employee.licenseExpiryDate} />
                        </div>
                        <div>
                            {employee.licensePhotoUrl ? (
                                <Image src={employee.licensePhotoUrl} alt={t('employees_page.license.photo_alt')} width={300} height={180} className="rounded-md object-contain border" />
                            ) : (
                                <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                    <ImageIcon className="size-16 text-muted-foreground" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="personal_info">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.add_page.tabs.personal_info')}</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                            <InfoRow label={t('employees_page.add_page.form.nationality')} value={employee.nationality} />
                            <InfoRow label={t('auth.dob_label')} value={employee.dateOfBirth} />
                            <InfoRow label={t('employees_page.personal_info.place_of_birth')} value={employee.placeOfBirth} />
                            <InfoRow label={t('employees_page.personal_info.gender')} value={employee.gender ? t(`employees_page.personal_info.genders.${employee.gender}` as any) : undefined} />
                            <InfoRow label={t('employees_page.personal_info.marital_status')} value={employee.maritalStatus ? t(`employees_page.personal_info.marital_statuses.${employee.maritalStatus}` as any) : undefined} />
                        </div>
                        <Separator />
                        <div>
                            <h4 className="font-semibold text-lg mb-2">{t('employees_page.personal_info.emergency_contact')}</h4>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                                <InfoRow label={t('employees_page.personal_info.emergency_contact_name')} value={employee.emergencyContactName} />
                                <InfoRow label={t('employees_page.personal_info.emergency_contact_phone')} value={employee.emergencyContactPhone} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="financial">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.view_page.tabs.financial_info')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.add_page.financial.bank_name')} value={employee.bankName} />
                        </div>
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.add_page.financial.iban')} value={employee.iban} />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="job_data">
                 <Card>
                    <CardHeader><CardTitle>{t('employees_page.view_page.tabs.job_data')}</CardTitle></CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                        <div className='space-y-4'>
                            <InfoRow label={t('employees_page.job_data.employee_number')} value={employee.employeeNumber} />
                            <InfoRow label={t('employees_page.job_data.status')} value={employee.status === 'Active' ? t('yes') : t('no')} />
                            <InfoRow label={t('employees_page.job_data.is_seconded')} value={employee.isSeconded ? t('yes') : t('no')} />
                            <InfoRow label={t('employees_page.job_data.username')} value={employee.username} />
                        </div>
                         <div className='space-y-4'>
                            <InfoRow label={t('employees_page.job_data.file_number')} value={employee.fileNumber} />
                            <InfoRow label={t('employees_page.job_data.hire_date')} value={employee.hireDate} />
                             <InfoRow label={t('employees_page.job_data.end_date')} value={employee.endDate} />
                            <InfoRow label={t('employees_page.job_data.secondment_entity')} value={employee.secondmentEntity} />
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="certificates"><CertificatesTab employeeId={employeeId} /></TabsContent>
            <TabsContent value="dependents"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="documents"><p>{t('coming_soon.title')}</p></TabsContent>
            <TabsContent value="attachments"><p>{t('coming_soon.title')}</p></TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
