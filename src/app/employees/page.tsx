'use client';

import {
  FilePen,
  LoaderCircle,
  PlusCircle,
  Printer,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase, WithId, deleteDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export type Employee = {
    id: string;
    nameAr: string;
    nameEn: string;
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
  };

export default function EmployeesPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const firestore = useFirestore();

  const employeesQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'employees'), orderBy('jobTitle', 'asc'))
        : null,
    [firestore]
  );
  const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

  const handleDelete = (employeeId: string) => {
    if (!firestore) return;
    if (window.confirm(t('employees_page.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'employees', employeeId));
      toast({
        title: t('employees_page.delete_toast.success_title'),
        description: t('employees_page.delete_toast.success_description'),
      });
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('employees_page.title')}
        </h1>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Printer className="me-2 h-4 w-4" />
                {t('employees_page.print_button')}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Print Current View</DropdownMenuItem>
              <DropdownMenuItem>Print All</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild>
            <Link href="/employees/add">
              <PlusCircle className="me-2 h-4 w-4" />
              {t('employees_page.add_employee_button')}
            </Link>
          </Button>
        </div>
      </div>
      
      <div className="rounded-md border bg-muted/50 p-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t('employees_page.filters.search_label')}</span>
                <Input placeholder="" className="bg-white dark:bg-card h-9 w-40"/>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t('employees_page.filters.status')}</span>
                <Select>
                    <SelectTrigger className="w-[150px] h-9 bg-white dark:bg-card">
                        <SelectValue placeholder={t('employees_page.filters.active_in_company')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="active_in_company">{t('employees_page.filters.active_in_company')}</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t('employees_page.filters.team')}</span>
                <Select>
                    <SelectTrigger className="w-[120px] h-9 bg-white dark:bg-card">
                        <SelectValue placeholder={t('employees_page.filters.all')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">{t('employees_page.filters.all')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t('employees_page.filters.job_title')}</span>
                <Select>
                    <SelectTrigger className="w-[120px] h-9 bg-white dark:bg-card">
                        <SelectValue placeholder={t('employees_page.filters.all')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">{t('employees_page.filters.all')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t('employees_page.filters.nationality')}</span>
                 <Select>
                    <SelectTrigger className="w-[120px] h-9 bg-white dark:bg-card">
                        <SelectValue placeholder={t('employees_page.filters.all')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">{t('employees_page.filters.all')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{t('employees_page.filters.sort_by_label')}</span>
                <Select>
                    <SelectTrigger className="w-[120px] h-9 bg-white dark:bg-card">
                        <SelectValue placeholder={t('employees_page.filters.job_title')} />
                    </SelectTrigger>
                    <SelectContent>
                         <SelectItem value="job_title">{t('employees_page.filters.job_title')}</SelectItem>
                         <SelectItem value="name">{t('employees_page.table.name')}</SelectItem>
                    </SelectContent>
                </Select>
                 <Select>
                    <SelectTrigger className="w-[120px] h-9 bg-white dark:bg-card">
                        <SelectValue placeholder={t('employees_page.filters.ascending')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ascending">{t('employees_page.filters.ascending')}</SelectItem>
                        <SelectItem value="descending">{t('employees_page.filters.descending')}</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>{t('employees_page.table.name')}</TableHead>
              <TableHead>
                {t('employees_page.table.department_job_title')}
              </TableHead>
              <TableHead>
                {t('employees_page.table.nationality')}
              </TableHead>
              <TableHead>{t('employees_page.table.email')}</TableHead>
              <TableHead>{t('employees_page.table.phone_number')}</TableHead>
              <TableHead className="w-24 text-center">{t('employees_page.table.actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-60 text-center text-muted-foreground"
                >
                  <div className="flex items-center justify-center gap-2">
                    <LoaderCircle className="h-5 w-5 animate-spin" />
                    <span>{t('projects_page.loading')}</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : employees && employees.length > 0 ? (
              employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center justify-between">
                        <Link href={`/employees/view/${employee.id}`} className="flex flex-col hover:underline">
                            <span>{employee.nameAr}</span>
                            <span className="text-sm text-blue-600 dark:text-blue-400">
                                {employee.nameEn}
                            </span>
                        </Link>
                         <Avatar className="size-8">
                          <AvatarImage src={employee.photoUrl || `https://picsum.photos/seed/${employee.id}/32`} alt={employee.nameEn} />
                          <AvatarFallback>{employee.nameEn?.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </div>
                  </TableCell>
                  <TableCell>
                    {employee.department} / {employee.jobTitle}
                  </TableCell>
                  <TableCell>{employee.nationality}</TableCell>
                  <TableCell>{employee.email || 'N/A'}</TableCell>
                  <TableCell>{employee.mobile || 'N/A'}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(employee.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button asChild size="icon" variant="ghost">
                        <Link href={`/employees/edit/${employee.id}`}>
                          <FilePen className="h-4 w-4 text-green-600" />
                        </Link>
                      </Button>
                      <Button size="icon" variant="ghost">
                        <Printer className="h-4 w-4 text-blue-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-60 text-center text-muted-foreground"
                >
                  {t('projects_page.no_data')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
