'use client';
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
import { Badge } from '@/components/ui/badge';
import { PlusCircle, FilePen, Trash2, LoaderCircle, Home } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import React from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { useToast } from '@/hooks/use-toast';

// Types
export type Accident = {
  projectId: string;
  employeeId: string;
  accidentDate: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
};

export type NearMiss = {
  projectId: string;
  incidentDate: string;
  reportedBy: string;
  description: string;
};

export type WorkPermit = {
  projectId: string;
  permitNumber: string;
  expiryDate: string;
  status: 'Active' | 'Expired';
};

type Project = {
    name: string;
};

type Employee = {
    nameAr: string;
};


export default function HsePage() {
  const { t } = useLocale();
  const firestore = useFirestore();

  const projectsQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'projects'), orderBy('name', 'asc')) : null), [firestore]);
  const { data: projects, isLoading: isLoadingProjects } = useCollection<Project>(projectsQuery);

  const employeesQuery = useMemoFirebase(() => (firestore ? query(collection(firestore, 'employees'), orderBy('nameAr', 'asc')) : null), [firestore]);
  const { data: employees, isLoading: isLoadingEmployees } = useCollection<Employee>(employeesQuery);
  
  const projectMap = React.useMemo(() => {
    if (!projects) return new Map<string, string>();
    return new Map(projects.map(p => [p.id, p.name]));
  }, [projects]);

  const employeeMap = React.useMemo(() => {
    if (!employees) return new Map<string, string>();
    return new Map(employees.map(e => [e.id, e.nameAr]));
  }, [employees]);

  const isLoading = isLoadingProjects || isLoadingEmployees;

  return (
    <div className="flex flex-col gap-6">
       <header>
        <h1 className="font-headline text-2xl font-semibold text-primary">
          {t('nav.hse')}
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
              <BreadcrumbPage>{t('nav.hse')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
    <Tabs defaultValue="accidents" className="flex flex-col gap-4">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="accidents">
            {t('hse_page.tabs.accidents')}
          </TabsTrigger>
          <TabsTrigger value="near_misses">
            {t('hse_page.tabs.near_misses')}
          </TabsTrigger>
          <TabsTrigger value="work_permits">
            {t('hse_page.tabs.work_permits')}
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="accidents">
        <AccidentsTab projectMap={projectMap} employeeMap={employeeMap} isLoading={isLoading} />
      </TabsContent>
      <TabsContent value="near_misses">
        <NearMissesTab projectMap={projectMap} employeeMap={employeeMap} isLoading={isLoading} />
      </TabsContent>
      <TabsContent value="work_permits">
        <WorkPermitsTab projectMap={projectMap} isLoading={isLoading} />
      </TabsContent>
    </Tabs>
    </div>
  );
}

function AccidentsTab({ projectMap, employeeMap, isLoading: isLoadingMaps }: { projectMap: Map<string, string>, employeeMap: Map<string, string>, isLoading: boolean }) {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();
  const accidentsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'accidents'), orderBy('accidentDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: accidents, isLoading: isLoadingAccidents } = useCollection<Accident>(accidentsQuery);
  const isLoading = isLoadingMaps || isLoadingAccidents;

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('hse_page.accidents.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'accidents', id));
      toast({
        title: t('hse_page.accidents.delete_toast_success_title'),
      });
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">
            {t('hse_page.accidents.title')}
          </CardTitle>
          <CardDescription>
            {t('hse_page.accidents.description')}
          </CardDescription>
        </div>
        <Button size="sm" asChild>
          <Link href="/hse/accidents/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('hse_page.accidents.add_button')}
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                {t('hse_page.accidents.table.project')}
              </TableHead>
              <TableHead>{t('hse_page.accidents.table.employee')}</TableHead>
              <TableHead>{t('hse_page.accidents.table.date')}</TableHead>
              <TableHead>
                {t('hse_page.accidents.table.severity')}
              </TableHead>
              <TableHead>
                {t('hse_page.accidents.table.description')}
              </TableHead>
              <TableHead className="text-right">
                {t('hse_page.table.actions')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-60 text-center">
                  <LoaderCircle className="mx-auto animate-spin" />
                </TableCell>
              </TableRow>
            ) : accidents && accidents.length > 0 ? (
              accidents.map((accident) => (
                <TableRow key={accident.id}>
                  <TableCell className="font-medium">
                    <Link href={`/projects/view/${accident.projectId}`} className="hover:underline">
                      {projectMap.get(accident.projectId) || accident.projectId}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Link href={`/employees/view/${accident.employeeId}`} className="hover:underline">
                        {employeeMap.get(accident.employeeId) || accident.employeeId}
                    </Link>
                  </TableCell>
                  <TableCell>{accident.accidentDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        accident.severity === 'High'
                          ? 'destructive'
                          : accident.severity === 'Medium'
                            ? 'secondary'
                            : 'outline'
                      }
                    >
                      {t(
                        `hse_page.severity.${accident.severity.toLowerCase()}` as any
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>{accident.description}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <FilePen className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(accident.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan={6} className="h-60 text-center text-muted-foreground">
                        {t('projects_page.no_data')}
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function NearMissesTab({ projectMap, employeeMap, isLoading: isLoadingMaps }: { projectMap: Map<string, string>, employeeMap: Map<string, string>, isLoading: boolean }) {
    const { t } = useLocale();
    const firestore = useFirestore();
    const { toast } = useToast();
    const nearMissesQuery = useMemoFirebase(
      () =>
        firestore
          ? query(collection(firestore, 'nearMisses'), orderBy('incidentDate', 'desc'))
          : null,
      [firestore]
    );
    const { data: nearMisses, isLoading: isLoadingNearMisses } = useCollection<NearMiss>(nearMissesQuery);
    const isLoading = isLoadingMaps || isLoadingNearMisses;
  
    const handleDelete = (id: string) => {
        if (!firestore) return;
        if (window.confirm(t('hse_page.near_misses.delete_confirm'))) {
            deleteDocumentNonBlocking(doc(firestore, 'nearMisses', id));
            toast({
                title: t('hse_page.near_misses.delete_toast_success_title'),
            });
        }
    };

    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">
              {t('hse_page.near_misses.title')}
            </CardTitle>
            <CardDescription>
              {t('hse_page.near_misses.description')}
            </CardDescription>
          </div>
          <Button size="sm" asChild>
            <Link href="/hse/near-misses/add">
                <PlusCircle className="me-2 h-4 w-4" />
                {t('hse_page.near_misses.add_button')}
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  {t('hse_page.near_misses.table.project')}
                </TableHead>
                <TableHead>
                  {t('hse_page.near_misses.table.date')}
                </TableHead>
                <TableHead>
                  {t('hse_page.near_misses.table.reported_by')}
                </TableHead>
                <TableHead>
                  {t('hse_page.near_misses.table.description')}
                </TableHead>
                <TableHead className="text-right">
                  {t('hse_page.table.actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
            {isLoading ? (
                <TableRow>
                    <TableCell colSpan={5} className="h-60 text-center">
                        <LoaderCircle className="mx-auto animate-spin" />
                    </TableCell>
                </TableRow>
            ) : nearMisses && nearMisses.length > 0 ? (
              nearMisses.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-medium">
                    <Link href={`/projects/view/${incident.projectId}`} className="hover:underline">
                        {projectMap.get(incident.projectId) || incident.projectId}
                    </Link>
                  </TableCell>
                  <TableCell>{incident.incidentDate}</TableCell>
                  <TableCell>
                    <Link href={`/employees/view/${incident.reportedBy}`} className="hover:underline">
                        {employeeMap.get(incident.reportedBy) || incident.reportedBy}
                    </Link>
                  </TableCell>
                  <TableCell>{incident.description}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <FilePen className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(incident.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan={5} className="h-60 text-center text-muted-foreground">
                        {t('projects_page.no_data')}
                    </TableCell>
                </TableRow>
            )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
  
  function WorkPermitsTab({ projectMap, isLoading: isLoadingMaps }: { projectMap: Map<string, string>, isLoading: boolean }) {
    const { t } = useLocale();
    const firestore = useFirestore();
    const { toast } = useToast();
    const workPermitsQuery = useMemoFirebase(
      () =>
        firestore
          ? query(collection(firestore, 'workPermits'), orderBy('expiryDate', 'desc'))
          : null,
      [firestore]
    );
    const { data: workPermits, isLoading: isLoadingWorkPermits } = useCollection<WorkPermit>(workPermitsQuery);
    const isLoading = isLoadingMaps || isLoadingWorkPermits;

    const handleDelete = (id: string) => {
        if (!firestore) return;
        if (window.confirm(t('hse_page.work_permits.delete_confirm'))) {
            deleteDocumentNonBlocking(doc(firestore, 'workPermits', id));
            toast({
                title: t('hse_page.work_permits.delete_toast_success_title'),
            });
        }
    };

    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">
              {t('hse_page.work_permits.title')}
            </CardTitle>
            <CardDescription>
              {t('hse_page.work_permits.description')}
            </CardDescription>
          </div>
          <Button size="sm" asChild>
            <Link href="/hse/work-permits/add">
              <PlusCircle className="me-2 h-4 w-4" />
              {t('hse_page.work_permits.add_button')}
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  {t('hse_page.work_permits.table.project')}
                </TableHead>
                <TableHead>{t('hse_page.work_permits.table.type')}</TableHead>
                <TableHead>
                  {t('hse_page.work_permits.table.expiry_date')}
                </TableHead>
                <TableHead>
                  {t('hse_page.work_permits.table.status')}
                </TableHead>
                <TableHead className="text-right">
                  {t('hse_page.table.actions')}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
            {isLoading ? (
                <TableRow>
                    <TableCell colSpan={5} className="h-60 text-center">
                        <LoaderCircle className="mx-auto animate-spin" />
                    </TableCell>
                </TableRow>
            ): workPermits && workPermits.length > 0 ? (
              workPermits.map((permit) => (
                <TableRow key={permit.id}>
                  <TableCell className="font-medium">
                    <Link href={`/projects/view/${permit.projectId}`} className="hover:underline">
                        {projectMap.get(permit.projectId) || permit.projectId}
                    </Link>
                  </TableCell>
                  <TableCell>{permit.permitNumber}</TableCell>
                  <TableCell>{permit.expiryDate}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        permit.status === 'Active' ? 'default' : 'secondary'
                      }
                    >
                      {t(
                        `hse_page.work_permits.status.${permit.status.toLowerCase()}` as any
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <FilePen className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(permit.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan={5} className="h-60 text-center text-muted-foreground">
                        {t('projects_page.no_data')}
                    </TableCell>
                </TableRow>
            )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
