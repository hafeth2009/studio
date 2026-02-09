'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase, WithId, setDocument } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';
import {
  Briefcase,
  Car,
  CircleDollarSign,
  Contact,
  CreditCard,
  Fingerprint,
  HeartPulse,
  Home,
  ImageIcon,
  Landmark,
  LoaderCircle,
  Shield,
  User,
  FilePen,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import dayjs from 'dayjs';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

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

const employeeFormSchema = z.object({
  nameAr: z.string().min(1, { message: 'الاسم بالعربي مطلوب' }),
  nameEn: z.string().min(1, { message: 'Name in English is required' }),
  employeeNumber: z.string().optional(),
  branch: z.string().min(1, { message: 'الفرع مطلوب' }),
  department: z.string().min(1, { message: 'القسم مطلوب' }),
  jobTitle: z.string().min(1, { message: 'المسمى الوظيفي مطلوب' }),
  team: z.string().min(1, { message: 'الفريق مطلوب' }),
  // Contact Tab
  mobile: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email({ message: 'Invalid email address' }).optional().or(z.literal('')),
  city: z.string().optional(),
  neighborhood: z.string().optional(),
  street: z.string().optional(),
  address: z.string().optional(),
    // Residence/ID Tab
  identityNumber: z.string().min(1, { message: 'Identity number is required'}),
  nationality: z.string().min(1, { message: 'Nationality is required'}),
  identityType: z.enum(['id_card', 'residence_permit']).optional(),
  identityIssuePlace: z.string().optional(),
  identityIssueDate: z.string().optional(),
  identityExpiryDate: z.string().optional(),
    // Passport Tab
  passportNumber: z.string().optional(),
  passportIssuePlace: z.string().optional(),
  passportIssueDate: z.string().optional(),
  passportExpiryDate: z.string().optional(),
  // Insurance Tab
  insuranceProvider: z.string().optional(),
  insurancePolicyNumber: z.string().optional(),
  insuranceExpiryDate: z.string().optional(),
  // Security Card
  securityCardNumber: z.string().optional(),
  securityCardIssueDate: z.string().optional(),
  securityCardExpiryDate: z.string().optional(),
  // License Tab
  licenseType: z.string().optional(),
  licenseRestrictions: z.string().optional(),
  licenseIssueDate: z.string().optional(),
  licenseExpiryDate: z.string().optional(),
  // Financial Tab
  bankName: z.string().optional(),
  iban: z.string().optional(),
  // Job Data
  fileNumber: z.string().optional(),
  hireDate: z.string().optional(),
  endDate: z.string().optional(),
  isSeconded: z.boolean().default(false),
  secondmentEntity: z.string().optional(),
  username: z.string().optional(),
  // Personal Info
  dateOfBirth: z.string().optional(),
  placeOfBirth: z.string().optional(),
  gender: z.enum(['male', 'female']).optional(),
  maritalStatus: z.enum(['single', 'married', 'divorced', 'widowed']).optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
});

type EmployeeFormData = z.infer<typeof employeeFormSchema>;

export default function EditEmployeePage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const employeeId = params.id as string;
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [idPhotoUrl, setIdPhotoUrl] = useState<string | null>(null);
  const [passportPhotoUrl1, setPassportPhotoUrl1] = useState<string | null>(null);
  const [passportPhotoUrl2, setPassportPhotoUrl2] = useState<string | null>(null);
  const [insurancePhotoUrl, setInsurancePhotoUrl] = useState<string | null>(null);
  const [licensePhotoUrl, setLicensePhotoUrl] = useState<string | null>(null);
  const [securityCardPhotoUrl, setSecurityCardPhotoUrl] = useState<string | null>(null);


  const employeeDocRef = useMemoFirebase(
    () => (firestore && employeeId ? doc(firestore, 'employees', employeeId) : null),
    [firestore, employeeId]
  );
  const { data: employee, isLoading } = useDoc<Employee>(employeeDocRef);

  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: {
      nameAr: '',
      nameEn: '',
      employeeNumber: '',
      branch: '',
      department: '',
      jobTitle: '',
      team: '',
      mobile: '',
      phone: '',
      email: '',
      city: '',
      neighborhood: '',
      street: '',
      address: '',
      identityNumber: '',
      nationality: '',
      identityType: 'id_card',
      identityIssuePlace: '',
      identityIssueDate: '',
      identityExpiryDate: '',
      passportNumber: '',
      passportIssuePlace: '',
      passportIssueDate: '',
      passportExpiryDate: '',
      insuranceProvider: '',
      insurancePolicyNumber: '',
      insuranceExpiryDate: '',
      securityCardNumber: '',
      securityCardIssueDate: '',
      securityCardExpiryDate: '',
      licenseType: '',
      licenseRestrictions: '',
      licenseIssueDate: '',
      licenseExpiryDate: '',
      bankName: '',
      iban: '',
      fileNumber: '',
      hireDate: '',
      endDate: '',
      isSeconded: false,
      secondmentEntity: '',
      username: '',
      dateOfBirth: '',
      placeOfBirth: '',
      gender: undefined,
      maritalStatus: undefined,
      emergencyContactName: '',
      emergencyContactPhone: '',
    }
  });

  useEffect(() => {
    if (employee) {
      const formatDate = (date: any) => {
        if (!date) return '';
        // Handle both Firestore Timestamps and date strings/objects
        const dateObj = date.toDate ? date.toDate() : new Date(date);
        // Check if the created date object is valid
        if (isNaN(dateObj.getTime())) {
          return '';
        }
        return dayjs(dateObj).format('YYYY-MM-DD');
      };

      form.reset({
        ...employee,
        identityIssueDate: formatDate(employee.identityIssueDate),
        identityExpiryDate: formatDate(employee.identityExpiryDate),
        passportIssueDate: formatDate(employee.passportIssueDate),
        passportExpiryDate: formatDate(employee.passportExpiryDate),
        insuranceExpiryDate: formatDate(employee.insuranceExpiryDate),
        securityCardIssueDate: formatDate(employee.securityCardIssueDate),
        securityCardExpiryDate: formatDate(employee.securityCardExpiryDate),
        licenseIssueDate: formatDate(employee.licenseIssueDate),
        licenseExpiryDate: formatDate(employee.licenseExpiryDate),
        hireDate: formatDate(employee.hireDate),
        endDate: formatDate(employee.endDate),
        dateOfBirth: formatDate(employee.dateOfBirth),
      });

      if (employee.photoUrl) setPhotoUrl(employee.photoUrl);
      if (employee.identityPhotoUrl) setIdPhotoUrl(employee.identityPhotoUrl);
      if (employee.passportPhotoUrl1) setPassportPhotoUrl1(employee.passportPhotoUrl1);
      if (employee.passportPhotoUrl2) setPassportPhotoUrl2(employee.passportPhotoUrl2);
      if (employee.insurancePhotoUrl) setInsurancePhotoUrl(employee.insurancePhotoUrl);
      if (employee.licensePhotoUrl) setLicensePhotoUrl(employee.licensePhotoUrl);
      if (employee.securityCardPhotoUrl) setSecurityCardPhotoUrl(employee.securityCardPhotoUrl);
    }
  }, [employee, form]);

  const handleFileChange = (setter: React.Dispatch<React.SetStateAction<string | null>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setter(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (values: EmployeeFormData) => {
    if (!employeeDocRef) return;
    try {
      const dataToSave: { [key: string]: any } = { 
        ...values,
        photoUrl: photoUrl,
        identityPhotoUrl: idPhotoUrl,
        passportPhotoUrl1: passportPhotoUrl1,
        passportPhotoUrl2: passportPhotoUrl2,
        insurancePhotoUrl: insurancePhotoUrl,
        licensePhotoUrl: licensePhotoUrl,
        securityCardPhotoUrl: securityCardPhotoUrl
      };

      Object.keys(dataToSave).forEach(key => {
        if (dataToSave[key] === undefined) {
          dataToSave[key] = null;
        }
      });

      await setDocument(employeeDocRef, dataToSave, { merge: true });
      toast({
        title: t('employees_page.edit_page.toast.success_title'),
        description: t('employees_page.edit_page.toast.success_description'),
      });
      router.push(`/employees/view/${employeeId}`);
    } catch (error) {
        console.error("Error updating employee:", error);
        toast({
            variant: "destructive",
            title: t('employees_page.edit_page.toast.error_title'),
            description: (error as Error).message || t('employees_page.edit_page.toast.error_description'),
        });
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('employees_page.edit_page.loading')}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('employees_page.edit_page.title')}
        </h1>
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
              <BreadcrumbLink asChild>
                <Link href={`/employees/view/${employeeId}`}>
                  {employee?.nameAr || '...'}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {t('employees_page.edit_page.breadcrumb')}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
       <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-1 flex flex-col items-center justify-start gap-4">
                <div className="relative size-48 rounded-md border bg-muted/50">
                  {photoUrl ? (
                    <Image
                      src={photoUrl}
                      alt={t('employees_page.add_page.photo_alt')}
                      fill
                      className="rounded-md object-cover"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <ImageIcon className="size-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <Label
                  htmlFor="picture"
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'cursor-pointer'
                  )}
                >
                  <FilePen className="me-2" />
                  {t('employees_page.add_page.form.choose_photo')}
                </Label>
                <Input
                  id="picture"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange(setPhotoUrl)}
                  className="sr-only"
                />
              </div>
              <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="nameAr"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('employees_page.add_page.form.name_ar')}</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value || ''} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nameEn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('employees_page.add_page.form.name_en')}</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value || ''} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="employeeNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.employee_number_label')}</FormLabel>
                      <FormControl>
                        <Input {...field} value={field.value || ''} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="branch"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('employees_page.add_page.form.branch')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ''} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('employees_page.add_page.form.branch_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="main">{t('employees_page.add_page.form.main_branch')}</SelectItem>
                          <SelectItem value="شقراء">شقراء</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('employees_page.add_page.form.department')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ''} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('employees_page.add_page.form.department_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="hr">HR</SelectItem>
                          <SelectItem value="it">IT</SelectItem>
                          <SelectItem value="اداري">اداري</SelectItem>
                          <SelectItem value="ارضي">ارضي</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="jobTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('employees_page.add_page.form.job_title')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ''} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('employees_page.add_page.form.job_title_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Manager">Manager</SelectItem>
                          <SelectItem value="Developer">Developer</SelectItem>
                          <SelectItem value="مدير القسم">مدير القسم</SelectItem>
                          <SelectItem value="سكرتير">سكرتير</SelectItem>
                          <SelectItem value="عامل">عامل</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="team"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('employees_page.add_page.form.team')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ''} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('employees_page.add_page.form.team_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Team A">Team A</SelectItem>
                          <SelectItem value="Team B">Team B</SelectItem>
                          <SelectItem value="اداري">اداري</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="contact" dir={dir}>
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
              <TabsTrigger value="contact"> <Contact className="me-2" /> {t('employees_page.add_page.tabs.contact')} </TabsTrigger>
              <TabsTrigger value="residence"> <Fingerprint className="me-2" /> {t('employees_page.add_page.tabs.residence_id')} </TabsTrigger>
              <TabsTrigger value="passport"> <CreditCard className="me-2" /> {t('employees_page.add_page.tabs.passport')} </TabsTrigger>
              <TabsTrigger value="insurance"> <HeartPulse className="me-2" /> {t('employees_page.add_page.tabs.insurance')} </TabsTrigger>
              <TabsTrigger value="security"> <Shield className="me-2" /> {t('employees_page.add_page.tabs.security_card')} </TabsTrigger>
              <TabsTrigger value="license"> <Car className="me-2" /> {t('employees_page.add_page.tabs.license')} </TabsTrigger>
              <TabsTrigger value="personal"> <User className="me-2" /> {t('employees_page.add_page.tabs.personal_info')} </TabsTrigger>
              <TabsTrigger value="financial"> <CircleDollarSign className="me-2" /> {t('employees_page.add_page.tabs.financial_info')} </TabsTrigger>
              <TabsTrigger value="job"> <Briefcase className="me-2" /> {t('employees_page.add_page.tabs.job_data')} </TabsTrigger>
            </TabsList>
            <TabsContent value="contact">
              <Card><CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="mobile" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.contact.mobile')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl></FormItem>)} />
                <FormField control={form.control} name="phone" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.contact.phone')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl></FormItem>)} />
                <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.contact.email')}</FormLabel><FormControl><Input type="email" {...field} value={field.value || ''} /></FormControl></FormItem>)} />
                <FormField control={form.control} name="city" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.contact.city')}</FormLabel><Select onValueChange={field.onChange} value={field.value || ''} dir={dir}><FormControl><SelectTrigger><SelectValue placeholder={t('employees_page.add_page.contact.city_placeholder')} /></SelectTrigger></FormControl><SelectContent><SelectItem value="الارطاويه">الارطاويه</SelectItem><SelectItem value="riyadh">Riyadh</SelectItem><SelectItem value="jeddah">Jeddah</SelectItem></SelectContent></Select></FormItem>)} />
                <FormField control={form.control} name="neighborhood" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.contact.neighborhood')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl></FormItem>)} />
                <FormField control={form.control} name="street" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.contact.street')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl></FormItem>)} />
                <FormField control={form.control} name="address" render={({ field }) => ( <FormItem className="md:col-span-2"><FormLabel>{t('employees_page.add_page.contact.address')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl></FormItem>)} />
              </CardContent></Card>
            </TabsContent>
            <TabsContent value="residence">
               <Card>
                <CardHeader><CardTitle>{t('employees_page.add_page.tabs.residence_id')}</CardTitle></CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="space-y-6">
                      <FormField control={form.control} name="identityType" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.add_page.residence.type')}</FormLabel><Select onValueChange={field.onChange} value={field.value} dir={dir}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="id_card">{t('employees_page.add_page.residence.id_card')}</SelectItem><SelectItem value="residence_permit">{t('employees_page.add_page.residence.residence_permit')}</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="identityNumber" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.add_page.form.identity_number')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="identityIssuePlace" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.add_page.residence.issue_place')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="identityIssueDate" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.add_page.residence.issue_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={form.control} name="identityExpiryDate" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.add_page.residence.expiry_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                       <FormField control={form.control} name="nationality" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.form.nationality')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <div className="flex flex-col items-center justify-center gap-4">
                        <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                          {idPhotoUrl ? ( <Image src={idPhotoUrl} alt="ID Photo" width={300} height={150} className="object-contain rounded-md"/> ) : ( <ImageIcon className="size-16 text-muted-foreground" /> )}
                        </div>
                        <Label htmlFor="id-photo-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}><FilePen className="me-2" />{t('employees_page.add_page.residence.choose_photo')}</Label>
                        <Input id="id-photo-upload" type="file" accept="image/*" onChange={handleFileChange(setIdPhotoUrl)} className="sr-only" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="passport">
              <Card>
                <CardHeader><CardTitle>{t('employees_page.add_page.tabs.passport')}</CardTitle></CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="space-y-6">
                        <FormField control={form.control} name="passportNumber" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.passport.number')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="passportIssuePlace" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.passport.issue_place')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="passportIssueDate" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.passport.issue_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="passportExpiryDate" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.add_page.passport.expiry')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <div className="flex flex-col items-center justify-start gap-6">
                        <div className="flex h-32 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                          {passportPhotoUrl1 ? ( <Image src={passportPhotoUrl1} alt="Passport Photo 1" width={200} height={100} className="object-contain rounded-md"/> ) : ( <ImageIcon className="size-16 text-muted-foreground" /> )}
                        </div>
                        <Label htmlFor="passport-photo1-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}><FilePen className="me-2" />{t('employees_page.add_page.passport.choose_photo')} 1</Label>
                        <Input id="passport-photo1-upload" type="file" accept="image/*" onChange={handleFileChange(setPassportPhotoUrl1)} className="sr-only" />
                        
                        <div className="flex h-32 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                          {passportPhotoUrl2 ? ( <Image src={passportPhotoUrl2} alt="Passport Photo 2" width={200} height={100} className="object-contain rounded-md"/> ) : ( <ImageIcon className="size-16 text-muted-foreground" /> )}
                        </div>
                        <Label htmlFor="passport-photo2-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}><FilePen className="me-2" />{t('employees_page.add_page.passport.choose_photo')} 2</Label>
                        <Input id="passport-photo2-upload" type="file" accept="image/*" onChange={handleFileChange(setPassportPhotoUrl2)} className="sr-only" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="insurance">
                <Card>
                <CardHeader>
                    <CardTitle>{t('employees_page.add_page.tabs.insurance')}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="space-y-6">
                            <FormField control={form.control} name="insuranceProvider" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.add_page.insurance.provider')}</FormLabel> <FormControl> <Input placeholder={t('employees_page.add_page.insurance.provider_placeholder')} {...field} value={field.value || ''} /> </FormControl> <FormMessage /> </FormItem> )}/>
                            <FormField control={form.control} name="insurancePolicyNumber" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.add_page.insurance.policy_number')}</FormLabel> <FormControl> <Input placeholder={t('employees_page.add_page.insurance.policy_number_placeholder')} {...field} value={field.value || ''} /> </FormControl> <FormMessage /> </FormItem> )}/>
                            <FormField control={form.control} name="insuranceExpiryDate" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.add_page.insurance.expiry_date')}</FormLabel> <FormControl> <Input type="date" {...field} value={field.value || ''} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        </div>
                         <div className="flex flex-col items-center justify-center gap-4">
                            <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                            {insurancePhotoUrl ? ( <Image src={insurancePhotoUrl} alt="Insurance Card" fill className="object-contain rounded-md" /> ) : ( <ImageIcon className="size-16 text-muted-foreground" /> )}
                            </div>
                            <Label htmlFor="insurance-photo-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}><FilePen className="me-2" />{t('employees_page.add_page.insurance.choose_photo')}</Label>
                            <Input id="insurance-photo-upload" type="file" accept="image/*" onChange={handleFileChange(setInsurancePhotoUrl)} className="sr-only" />
                        </div>
                    </div>
                </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="security">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.security_card.title')}</CardTitle></CardHeader>
                    <CardContent className="p-6">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="space-y-6">
                            <FormField control={form.control} name="securityCardNumber" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.security_card.card_number')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="securityCardIssueDate" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.security_card.issue_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="securityCardExpiryDate" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.security_card.expiry_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem> )} />
                        </div>
                        <div className="flex flex-col items-center justify-center gap-4">
                            <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                                {securityCardPhotoUrl ? ( <Image src={securityCardPhotoUrl} alt={t('employees_page.security_card.photo_alt')} fill className="object-contain rounded-md" />) : ( <ImageIcon className="size-16 text-muted-foreground" /> )}
                            </div>
                            <Label htmlFor="security-photo-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}><FilePen className="me-2" />{t('employees_page.security_card.choose_photo')}</Label>
                            <Input id="security-photo-upload" type="file" accept="image/*" onChange={handleFileChange(setSecurityCardPhotoUrl)} className="sr-only" />
                        </div>
                    </div>
                    </CardContent>
                </Card>
            </TabsContent>
             <TabsContent value="license">
                <Card>
                <CardHeader><CardTitle>{t('employees_page.add_page.tabs.license')}</CardTitle></CardHeader>
                <CardContent className="p-6">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <div className="space-y-6">
                            <FormField control={form.control} name="licenseType" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.license.type')}</FormLabel> <FormControl> <Input {...field} value={field.value || ''}/> </FormControl> <FormMessage /> </FormItem> )}/>
                            <FormField control={form.control} name="licenseRestrictions" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.license.restrictions')}</FormLabel> <FormControl> <Input {...field} value={field.value || ''}/> </FormControl> <FormMessage /> </FormItem> )}/>
                            <FormField control={form.control} name="licenseIssueDate" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.license.issue_date')}</FormLabel> <FormControl> <Input type="date" {...field} value={field.value || ''}/> </FormControl> <FormMessage /> </FormItem> )}/>
                            <FormField control={form.control} name="licenseExpiryDate" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.license.expiry_date')}</FormLabel> <FormControl> <Input type="date" {...field} value={field.value || ''}/> </FormControl> <FormMessage /> </FormItem> )}/>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-4">
                            <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                            {licensePhotoUrl ? ( <Image src={licensePhotoUrl} alt={t('employees_page.license.photo_alt')} fill className="object-contain rounded-md" /> ) : ( <ImageIcon className="size-16 text-muted-foreground" /> )}
                            </div>
                            <Label htmlFor="license-photo-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}><FilePen className="me-2" />{t('employees_page.license.choose_photo')}</Label>
                            <Input id="license-photo-upload" type="file" accept="image/*" onChange={handleFileChange(setLicensePhotoUrl)} className="sr-only" />
                        </div>
                    </div>
                </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="personal">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.add_page.tabs.personal_info')}</CardTitle></CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="dateOfBirth" render={({ field }) => (<FormItem><FormLabel>{t('auth.dob_label')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="placeOfBirth" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.personal_info.place_of_birth')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="gender" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.personal_info.gender')}</FormLabel><Select onValueChange={field.onChange} value={field.value} dir={dir}><FormControl><SelectTrigger><SelectValue placeholder={t('employees_page.personal_info.gender_placeholder')} /></SelectTrigger></FormControl><SelectContent><SelectItem value="male">{t('employees_page.personal_info.genders.male')}</SelectItem><SelectItem value="female">{t('employees_page.personal_info.genders.female')}</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name="maritalStatus" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.personal_info.marital_status')}</FormLabel><Select onValueChange={field.onChange} value={field.value} dir={dir}><FormControl><SelectTrigger><SelectValue placeholder={t('employees_page.personal_info.marital_status_placeholder')} /></SelectTrigger></FormControl><SelectContent><SelectItem value="single">{t('employees_page.personal_info.marital_statuses.single')}</SelectItem><SelectItem value="married">{t('employees_page.personal_info.marital_statuses.married')}</SelectItem><SelectItem value="divorced">{t('employees_page.personal_info.marital_statuses.divorced')}</SelectItem><SelectItem value="widowed">{t('employees_page.personal_info.marital_statuses.widowed')}</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                            <div className="md:col-span-2 mt-4">
                                <h3 className="text-lg font-semibold mb-4">{t('employees_page.personal_info.emergency_contact')}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="emergencyContactName" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.personal_info.emergency_contact_name')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="emergencyContactPhone" render={({ field }) => (<FormItem><FormLabel>{t('employees_page.personal_info.emergency_contact_phone')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                                </div>
                            </div>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="financial">
                <Card>
                    <CardHeader>
                        <CardTitle>{t('employees_page.add_page.tabs.financial_info')}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                         <FormField control={form.control} name="bankName" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.add_page.financial.bank_name')}</FormLabel> <FormControl> <Input placeholder={t('employees_page.add_page.financial.bank_name_placeholder')} {...field} value={field.value || ''} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="iban" render={({ field }) => ( <FormItem> <FormLabel>{t('employees_page.add_page.financial.iban')}</FormLabel> <FormControl> <Input placeholder={t('employees_page.add_page.financial.iban_placeholder')} {...field} value={field.value || ''} /> </FormControl> <FormMessage /> </FormItem> )}/>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="job">
                <Card>
                    <CardHeader><CardTitle>{t('employees_page.add_page.tabs.job_data')}</CardTitle></CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField control={form.control} name="fileNumber" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.job_data.file_number')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="username" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.job_data.username')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="hireDate" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.job_data.hire_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="endDate" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.job_data.end_date')}</FormLabel><FormControl><Input type="date" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="isSeconded" render={({ field }) => ( <FormItem className="flex flex-row items-center space-x-3 space-y-0 pt-8 rtl:space-x-reverse"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel className="font-normal">{t('employees_page.job_data.is_seconded')}</FormLabel></FormItem>)} />
                        <FormField control={form.control} name="secondmentEntity" render={({ field }) => ( <FormItem><FormLabel>{t('employees_page.job_data.secondment_entity')}</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
          <div className="flex justify-start gap-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              {t('edit_page.form.cancel_button')}
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
              {t('employees_page.edit_page.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
