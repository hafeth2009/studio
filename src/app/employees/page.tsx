'use client';

import {
  Eye,
  FilePen,
  LoaderCircle,
  PlusCircle,
  Printer,
  Search,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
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
import { EmployeeDetailsDialog } from '@/app/employees/components/employee-details-dialog';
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
        ? query(collection(firestore, 'employees'), orderBy('nameEn', 'asc'))
        : null,
    [firestore]
  );
  const { data: employees, isLoading } = useCollection<Employee>(employeesQuery);

  const handleDelete = async (employeeId: string) => {
    if (!firestore) return;
    if (window.confirm(t('employees_page.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(doc(firestore, 'employees', employeeId));
        toast({
          title: t('employees_page.delete_toast.success_title'),
          description: t('employees_page.delete_toast.success_description'),
        });
      } catch (error) {
        // Error is handled globally by FirebaseErrorListener
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-2xl font-semibold">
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
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <div className="relative flex-1 md:min-w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:right-2.5 rtl:left-auto" />
              <Input
                placeholder={t('employees_page.filters.search')}
                className="w-full ps-8"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:flex md:flex-wrap md:gap-2 lg:gap-4">
              <Select defaultValue="active_in_company">
                <SelectTrigger>
                  <SelectValue
                    placeholder={t('employees_page.filters.status')}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active_in_company">
                    {t('employees_page.filters.active_in_company')}
                  </SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder={t('employees_page.filters.team')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t('employees_page.filters.all')}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue
                    placeholder={t('employees_page.filters.job_title')}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t('employees_page.filters.all')}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue
                    placeholder={t('employees_page.filters.nationality')}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    {t('employees_page.filters.all')}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="job_title">
                <SelectTrigger>
                  <SelectValue
                    placeholder={t('employees_page.filters.sort_by')}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="job_title">
                    {t('employees_page.filters.job_title')}
                  </SelectItem>
                  <SelectItem value="name">
                    {t('employees_page.table.name')}
                  </SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="ascending">
                <SelectTrigger>
                  <SelectValue
                    placeholder={t('employees_page.filters.sort_order')}
                  />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ascending">
                    {t('employees_page.filters.ascending')}
                  </SelectItem>
                  <SelectItem value="descending">
                    {t('employees_page.filters.descending')}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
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
                <TableHead>
                  <span className="sr-only">
                    {t('employees_page.table.actions')}
                  </span>
                </TableHead>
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
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={employee.photoUrl || undefined} alt={employee.nameEn} />
                          <AvatarFallback>{employee.nameEn?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span>{employee.nameAr}</span>
                          <span className="text-sm text-muted-foreground">
                            {employee.nameEn}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {employee.department} / {employee.jobTitle}
                    </TableCell>
                    <TableCell>{employee.nationality}</TableCell>
                    <TableCell>{employee.email || 'N/A'}</TableCell>
                    <TableCell>{employee.mobile || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <EmployeeDetailsDialog employee={employee}>
                           <Button size="icon" variant="ghost">
                                <Eye className="h-4 w-4" />
                           </Button>
                        </EmployeeDetailsDialog>
                        <Button asChild size="icon" variant="ghost">
                          <Link href={`/employees/edit/${employee.id}`}>
                            <FilePen className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(employee.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost">
                          <Printer className="h-4 w-4" />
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
        </CardContent>
      </Card>
    </div>
  );
}
