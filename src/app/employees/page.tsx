import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { employees } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { EmployeeDetailsDialog } from './components/employee-details-dialog';

export default function EmployeesPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-headline">Employees</CardTitle>
            <CardDescription>
              Manage your employees and view their details.
            </CardDescription>
          </div>
          <Button size="sm">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden md:table-cell">Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">
                Contract End
              </TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell className="font-medium">{employee.name}</TableCell>
                <TableCell className="hidden md:table-cell">
                  {employee.project}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      employee.status === 'Active' ? 'default' : 'secondary'
                    }
                    className={
                      employee.status === 'Active'
                        ? 'bg-green-100 text-green-800'
                        : ''
                    }
                  >
                    {employee.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {employee.contractEndDate}
                </TableCell>
                <TableCell>
                  <EmployeeDetailsDialog employee={employee}>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </EmployeeDetailsDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
