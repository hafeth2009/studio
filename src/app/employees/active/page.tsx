'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import { Home, CheckCircle2, XCircle, Clock, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
} from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export type Employee = {
    nameAr: string;
    nameEn: string;
    department: string;
    jobTitle: string;
    photoUrl?: string;
    lastActive?: any; // Assuming it's a timestamp for online status
    status: 'Active' | 'Inactive';
};

function EmployeesTable({ employees, isLoading }: { employees: WithId<Employee>[] | null, isLoading: boolean }) {
    const { t, locale } = useLocale();

    if (isLoading) {
        return (
          <div className="flex h-60 items-center justify-center">
            <LoaderCircle className="mx-auto animate-spin" />
          </div>
        );
      }
    
      if (!employees || employees.length === 0) {
        return (
          <p className="p-8 text-center text-muted-foreground">
            {t('active_employees_page.no_employees_in_category')}
          </p>
        );
      }

    return (
        <Table>
            <TableHeader>
              <TableRow className="bg-transparent hover:bg-transparent">
                <TableHead className="text-center">{t('active_employees_page.table.last_activity')}</TableHead>
                <TableHead className="text-center">{t('active_employees_page.table.department_job_title')}</TableHead>
                <TableHead className="text-center">{t('active_employees_page.table.name')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                {employees.map((employee) => (
                    <TableRow key={employee.id}>
                        <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                                <Clock className="size-4 text-muted-foreground" />
                                <span>{t('active_employees_page.dummy_last_active')}</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-center">
                            <div className="flex flex-col">
                                <span>{employee.department}</span>
                                <span className="text-sm text-muted-foreground">{employee.jobTitle}</span>
                            </div>
                        </TableCell>
                        <TableCell>
                             <div className="flex items-center justify-end gap-3 rtl:flex-row-reverse">
                                <div className="flex flex-col items-end rtl:items-start">
                                    <span>{employee.nameAr}</span>
                                    <span className="text-sm text-primary">
                                        {employee.nameEn}
                                    </span>
                                </div>
                                <Avatar className="size-10">
                                    <AvatarImage src={employee.photoUrl || undefined} alt={employee.nameEn} />
                                    <AvatarFallback>{employee.nameEn?.charAt(0)}</AvatarFallback>
                                </Avatar>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

export default function ActiveEmployeesPage() {
  const { t } = useLocale();
  const firestore = useFirestore();

  const activeEmployeesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'employees'), where('status', '==', 'Active'))
        : null,
    [firestore]
  );
  const { data: activeEmployees, isLoading: isLoadingActive } = useCollection<Employee>(activeEmployeesQuery);

  const inactiveEmployeesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'employees'), where('status', '!=', 'Active'))
        : null,
    [firestore]
  );
  const { data: inactiveEmployees, isLoading: isLoadingInactive } = useCollection<Employee>(inactiveEmployeesQuery);

  const totalCount = (activeEmployees?.length || 0) + (inactiveEmployees?.length || 0);

  return (
    <div className="flex flex-col gap-6">
       <header>
        <h1 className="font-headline text-2xl font-semibold">
          {t('active_employees_page.title')}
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
              <BreadcrumbPage>{t('active_employees_page.title')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

       <div className="flex flex-col items-center justify-center gap-4 rounded-md border p-4">
        <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
                <Input placeholder={t('active_employees_page.filters.search_placeholder')} className="w-72" />
                <Select>
                    <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder={t('active_employees_page.filters.last_activity_placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="5">5 {t('active_employees_page.filters.minutes')}</SelectItem>
                        <SelectItem value="15">15 {t('active_employees_page.filters.minutes')}</SelectItem>
                        <SelectItem value="60">1 {t('active_employees_page.filters.hour')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="text-sm text-muted-foreground">
                {t('active_employees_page.total_count')}: <span className="font-bold text-foreground">{totalCount}</span>
            </div>
        </div>
      </div>

       <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-transparent p-0">
                <TabsTrigger value="active" className="group rounded-none border-b-2 border-transparent data-[state=active]:border-green-500 data-[state=active]:text-green-500 data-[state=active]:shadow-none">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="size-5 text-green-500" />
                        <span>{t('active_employees_page.tabs.active')}</span>
                        <div className="flex size-6 items-center justify-center rounded-full bg-green-500 text-white">{activeEmployees?.length || 0}</div>
                    </div>
                </TabsTrigger>
                <TabsTrigger value="inactive" className="group rounded-none border-b-2 border-transparent data-[state=active]:border-red-500 data-[state=active]:text-red-500 data-[state=active]:shadow-none">
                     <div className="flex items-center gap-2">
                        <XCircle className="size-5 text-red-500" />
                        <span>{t('active_employees_page.tabs.inactive')}</span>
                        <div className="flex size-6 items-center justify-center rounded-full bg-red-500 text-white">{inactiveEmployees?.length || 0}</div>
                    </div>
                </TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="mt-0">
                <div className="rounded-b-lg border border-t-0">
                    <EmployeesTable employees={activeEmployees} isLoading={isLoadingActive} />
                </div>
            </TabsContent>
            <TabsContent value="inactive" className="mt-0">
                 <div className="rounded-b-lg border border-t-0">
                    <EmployeesTable employees={inactiveEmployees} isLoading={isLoadingInactive} />
                </div>
            </TabsContent>
        </Tabs>
    </div>
  );
}
