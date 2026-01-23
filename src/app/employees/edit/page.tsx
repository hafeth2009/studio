'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
  Fingerprint,
  Home,
  Image as ImageIcon,
  Landmark,
  Shield,
  User,
  FilePen,
} from 'lucide-react';
import Link from 'next/link';

// Fake employee data for now
const employee = {
    nameAr: 'علي محمد علي باسودان',
    nameEn: 'Ali Mohammed Basudan',
    branch: 'شقراء',
    department: 'اداري',
    jobTitle: 'مدير القسم',
    team: 'اداري',
};


export default function EditEmployeePage() {
  const { t, dir } = useLocale();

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
                    <Link href="/employees">{employee.nameAr}</Link>
                </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('employees_page.edit_page.breadcrumb')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="order-2 flex flex-col items-center gap-6 md:order-1">
              <div className="flex h-48 w-full max-w-xs items-center justify-center rounded-md border-2 border-dashed">
                <ImageIcon className="size-16 text-muted-foreground" />
              </div>
              <Button type="button">{t('employees_page.add_page.form.choose_photo')}</Button>
            </div>
            <div className="grid grid-cols-1 gap-6 md:col-span-2 md:order-2">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name-ar">{t('employees_page.add_page.form.name_ar')}</Label>
                  <Input id="name-ar" defaultValue={employee.nameAr} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name-en">{t('employees_page.add_page.form.name_en')}</Label>
                  <Input id="name-en" defaultValue={employee.nameEn} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="branch">{t('employees_page.add_page.form.branch')}</Label>
                  <Select dir={dir} defaultValue="main">
                    <SelectTrigger id="branch">
                      <SelectValue placeholder={t('employees_page.add_page.form.branch_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="main">{employee.branch}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">{t('employees_page.add_page.form.department')}</Label>
                  <Select dir={dir} defaultValue="hr">
                    <SelectTrigger id="department">
                      <SelectValue placeholder={t('employees_page.add_page.form.department_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="hr">{employee.department}</SelectItem>
                        <SelectItem value="it">IT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="job-title">{t('employees_page.add_page.form.job_title')}</Label>
                  <Select dir={dir} defaultValue="manager">
                    <SelectTrigger id="job-title">
                      <SelectValue placeholder={t('employees_page.add_page.form.job_title_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                         <SelectItem value="manager">{employee.jobTitle}</SelectItem>
                         <SelectItem value="developer">Developer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="team">{t('employees_page.add_page.form.team')}</Label>
                  <Select dir={dir} defaultValue="team-a">
                    <SelectTrigger id="team">
                      <SelectValue placeholder={t('employees_page.add_page.form.team_placeholder')} />
                    </SelectTrigger>
                     <SelectContent>
                         <SelectItem value="team-a">{employee.team}</SelectItem>
                         <SelectItem value="team-b">Team B</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="contact" dir={dir}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
          <TabsTrigger value="contact"><Contact className="me-2"/>{t('employees_page.add_page.tabs.contact')}</TabsTrigger>
          <TabsTrigger value="residence"><Fingerprint className="me-2"/>{t('employees_page.add_page.tabs.residence_id')}</TabsTrigger>
          <TabsTrigger value="passport"><Landmark className="me-2"/>{t('employees_page.add_page.tabs.passport')}</TabsTrigger>
          <TabsTrigger value="insurance"><FilePen className="me-2"/>{t('employees_page.add_page.tabs.insurance')}</TabsTrigger>
          <TabsTrigger value="security"><Shield className="me-2"/>{t('employees_page.add_page.tabs.security_card')}</TabsTrigger>
          <TabsTrigger value="license"><Car className="me-2"/>{t('employees_page.add_page.tabs.license')}</TabsTrigger>
          <TabsTrigger value="personal"><User className="me-2"/>{t('employees_page.add_page.tabs.personal_info')}</TabsTrigger>
          <TabsTrigger value="financial"><CircleDollarSign className="me-2"/>{t('employees_page.add_page.tabs.financial_info')}</TabsTrigger>
          <TabsTrigger value="job"><Briefcase className="me-2"/>{t('employees_page.add_page.tabs.job_data')}</TabsTrigger>
        </TabsList>
        <TabsContent value="contact">
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="mobile">{t('employees_page.add_page.contact.mobile')}</Label>
                  <Input id="mobile" placeholder={t('employees_page.add_page.contact.mobile_placeholder')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t('employees_page.add_page.contact.phone')}</Label>
                  <Input id="phone" placeholder={t('employees_page.add_page.contact.phone_placeholder')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('employees_page.add_page.contact.email')}</Label>
                  <Input id="email" type="email" placeholder={t('employees_page.add_page.contact.email_placeholder')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">{t('employees_page.add_page.contact.city')}</Label>
                  <Select dir={dir}>
                    <SelectTrigger id="city">
                      <SelectValue placeholder={t('employees_page.add_page.contact.city_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="riyadh">Riyadh</SelectItem>
                      <SelectItem value="jeddah">Jeddah</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="neighborhood">{t('employees_page.add_page.contact.neighborhood')}</Label>
                  <Input id="neighborhood" placeholder={t('employees_page.add_page.contact.neighborhood_placeholder')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="street">{t('employees_page.add_page.contact.street')}</Label>
                  <Input id="street" placeholder={t('employees_page.add_page.contact.street_placeholder')} />
                </div>
                <div className="space-y-2 sm:col-span-2 md:col-span-1">
                  <Label htmlFor="address">{t('employees_page.add_page.contact.address')}</Label>
                  <Input id="address" placeholder={t('employees_page.add_page.contact.address_placeholder')} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <div className="flex justify-start">
        <Button>{t('employees_page.edit_page.form.save_button')}</Button>
      </div>

    </div>
  );
}
