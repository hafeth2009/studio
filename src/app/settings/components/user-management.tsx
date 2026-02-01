'use client';
import { useCollection, useFirestore, WithId, setDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import { useLocale } from '@/hooks/use-locale';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

// A simple type for the role document. The document can be empty.
type AdminRole = {};

export type Employee = {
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

export function UserManagement() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const employeesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'employees') : null),
    [firestore]
  );
  const { data: employees, isLoading: isLoadingEmployees } =
    useCollection<Employee>(employeesQuery);

  const rolesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'roles_admin') : null),
    [firestore]
  );
  const { data: adminRoles, isLoading: isLoadingRoles } =
    useCollection<AdminRole>(rolesQuery);

  const adminUids = React.useMemo(
    () => new Set(adminRoles?.map((role) => role.id)),
    [adminRoles]
  );

  const handleAdminChange = async (
    employee: WithId<Employee>,
    isAdmin: boolean
  ) => {
    if (!firestore) return;
    // For this to work correctly, the employee.id MUST be the Firebase Auth UID.
    const roleDocRef = doc(firestore, 'roles_admin', employee.id);

    try {
      if (isAdmin) {
        await setDocumentNonBlocking(roleDocRef, {}); // Create an empty document to grant admin
        toast({
          title: t('admin_page.user_management.toast.grant_success_title'),
          description: t(
            'admin_page.user_management.toast.grant_success_description',
            { name: employee.nameEn }
          ),
        });
      } else {
        await deleteDocumentNonBlocking(roleDocRef);
        toast({
          title: t('admin_page.user_management.toast.revoke_success_title'),
          description: t(
            'admin_page.user_management.toast.revoke_success_description',
            { name: employee.nameEn }
          ),
        });
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('admin_page.user_management.toast.error_title'),
        description: "An error occurred while changing admin status.",
      });
    }
  };

  const isLoading = isLoadingEmployees || isLoadingRoles;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <LoaderCircle className="animate-spin" />
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t('admin_page.user_management.table.name')}</TableHead>
          <TableHead>{t('admin_page.user_management.table.email')}</TableHead>
          <TableHead className="text-right">
            {t('admin_page.user_management.table.admin_status')}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {employees?.map((employee) => (
          <TableRow key={employee.id}>
            <TableCell>
                <div className="flex flex-col">
                    <span>{employee.nameEn}</span>
                    <span className="text-sm text-muted-foreground">{employee.nameAr}</span>
                </div>
            </TableCell>
            <TableCell>{employee.email || 'N/A'}</TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                <label htmlFor={`admin-switch-${employee.id}`}>
                    {t('admin_page.user_management.table.admin')}
                </label>
                <Switch
                  id={`admin-switch-${employee.id}`}
                  checked={adminUids.has(employee.id)}
                  onCheckedChange={(checked) => handleAdminChange(employee, checked)}
                  aria-label={`Administrator status for ${employee.nameEn}`}
                />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
