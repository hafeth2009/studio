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
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, query, orderBy, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import dayjs from 'dayjs';
import React from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

// Section-specific types
export type QualityTeamMember = {
  name: string;
  role:
    | 'Quality Engineer'
    | 'Electrical Works Supervisor'
    | 'Civil Works Supervisor';
};

export type WorkSpecification = {
  title: string;
  description?: string;
  type: 'Electrical' | 'Civil';
  createdAt: any; // Firestore timestamp
};

export type QualityReport = {
  reportNumber: string;
  projectId: string;
  inspectionDate: any;
  inspectorId: string;
  status: 'Passed' | 'Failed';
};

export type NonConformanceReport = {
  ncrNumber: string;
  projectId: string;
  responsiblePersonId: string;
  raisedDate: any;
  status: 'Open' | 'Closed';
};

type Project = {
    name: string;
};
type Employee = {
    nameAr: string;
};

// Main page component
export default function QualityPage() {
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
          {t('nav.quality')}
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
              <BreadcrumbPage>{t('nav.quality')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>
    <Tabs defaultValue="reports" className="flex flex-col gap-4">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="reports">
            {t('quality_page.tabs.reports')}
          </TabsTrigger>
          <TabsTrigger value="ncr">{t('quality_page.tabs.ncr')}</TabsTrigger>
          <TabsTrigger value="team">{t('quality_page.tabs.team')}</TabsTrigger>
          <TabsTrigger value="specifications">
            {t('quality_page.tabs.specifications')}
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="reports">
        <InspectionReportsTab projectMap={projectMap} employeeMap={employeeMap} isLoading={isLoading} />
      </TabsContent>
      <TabsContent value="ncr">
        <NcrTab projectMap={projectMap} employeeMap={employeeMap} isLoading={isLoading} />
      </TabsContent>
      <TabsContent value="team">
        <QualityTeamTab />
      </TabsContent>
      <TabsContent value="specifications">
        <WorkSpecificationsTab />
      </TabsContent>
    </Tabs>
    </div>
  );
}

// Tab Components
function InspectionReportsTab({ projectMap, employeeMap, isLoading: isLoadingMaps }: { projectMap: Map<string, string>, employeeMap: Map<string, string>, isLoading: boolean }) {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();
  const reportsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'qualityReports'), orderBy('inspectionDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: qualityReports, isLoading: isLoadingReports } = useCollection<QualityReport>(reportsQuery);

  const isLoading = isLoadingMaps || isLoadingReports;

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('quality_page.reports.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'qualityReports', id));
      toast({
        title: t('quality_page.reports.delete_toast_success_title'),
      });
    }
  };


  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">
            {t('quality_page.reports.title')}
          </CardTitle>
          <CardDescription>
            {t('quality_page.reports.description')}
          </CardDescription>
        </div>
        <Button size="sm" asChild>
          <Link href="/quality/reports/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('quality_page.reports.add_button')}
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('quality_page.reports.table.report_number')}</TableHead>
              <TableHead>{t('quality_page.reports.table.project')}</TableHead>
              <TableHead>{t('quality_page.reports.table.date')}</TableHead>
              <TableHead>{t('quality_page.reports.table.inspector')}</TableHead>
              <TableHead>{t('quality_page.reports.table.status')}</TableHead>
              <TableHead className="text-right">
                {t('quality_page.table.actions')}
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
          ) : qualityReports && qualityReports.length > 0 ? (
            qualityReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.reportNumber}</TableCell>
                <TableCell>
                    <Link href={`/projects/view/${report.projectId}`} className="hover:underline">
                        {projectMap.get(report.projectId) || report.projectId}
                    </Link>
                </TableCell>
                <TableCell>{dayjs(report.inspectionDate.toDate()).format('YYYY-MM-DD')}</TableCell>
                <TableCell>
                    <Link href={`/employees/view/${report.inspectorId}`} className="hover:underline">
                        {employeeMap.get(report.inspectorId) || report.inspectorId}
                    </Link>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      report.status === 'Passed' ? 'default' : 'destructive'
                    }
                    className={
                      report.status === 'Passed'
                        ? 'bg-green-100 text-green-800'
                        : ''
                    }
                  >
                    {t(
                      `quality_page.reports.status.${report.status.toLowerCase()}` as any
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
                      onClick={() => handleDelete(report.id)}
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

function NcrTab({ projectMap, employeeMap, isLoading: isLoadingMaps }: { projectMap: Map<string, string>, employeeMap: Map<string, string>, isLoading: boolean }) {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();
  const ncrQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'nonConformanceReports'), orderBy('raisedDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: nonConformanceReports, isLoading: isLoadingReports } = useCollection<NonConformanceReport>(ncrQuery);
  const isLoading = isLoadingMaps || isLoadingReports;

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (window.confirm(t('quality_page.ncr.delete_confirm'))) {
      deleteDocumentNonBlocking(doc(firestore, 'nonConformanceReports', id));
      toast({
        title: t('quality_page.ncr.delete_toast_success_title'),
      });
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">
            {t('quality_page.ncr.title')}
          </CardTitle>
          <CardDescription>{t('quality_page.ncr.description')}</CardDescription>
        </div>
        <Button size="sm" asChild>
          <Link href="/quality/ncr/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('quality_page.ncr.add_button')}
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('quality_page.ncr.table.id')}</TableHead>
              <TableHead>{t('quality_page.ncr.table.project')}</TableHead>
              <TableHead>{t('quality_page.ncr.table.date')}</TableHead>
              <TableHead>{t('quality_page.ncr.table.responsible')}</TableHead>
              <TableHead>{t('quality_page.ncr.table.status')}</TableHead>
              <TableHead className="text-right">
                {t('quality_page.table.actions')}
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
            ) : nonConformanceReports && nonConformanceReports.length > 0 ? (
                nonConformanceReports.map((report) => (
                <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.ncrNumber}</TableCell>
                    <TableCell>
                        <Link href={`/projects/view/${report.projectId}`} className="hover:underline">
                            {projectMap.get(report.projectId) || report.projectId}
                        </Link>
                    </TableCell>
                    <TableCell>{dayjs(report.raisedDate.toDate()).format('YYYY-MM-DD')}</TableCell>
                    <TableCell>
                        <Link href={`/employees/view/${report.responsiblePersonId}`} className="hover:underline">
                            {employeeMap.get(report.responsiblePersonId) || report.responsiblePersonId}
                        </Link>
                    </TableCell>
                    <TableCell>
                    <Badge
                        variant={
                        report.status === 'Open' ? 'destructive' : 'secondary'
                        }
                    >
                        {t(
                        `quality_page.ncr.status.${report.status.toLowerCase()}` as any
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
                        onClick={() => handleDelete(report.id)}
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

function QualityTeamTab() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const teamQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'qualityTeam'), orderBy('name', 'asc'))
        : null,
    [firestore]
  );
  const { data: teamMembers, isLoading } =
    useCollection<QualityTeamMember>(teamQuery);

  const handleDelete = async (memberId: string) => {
    if (!firestore) return;
    if (window.confirm(t('quality_page.team.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(doc(firestore, 'qualityTeam', memberId));
        toast({
          title: t('quality_page.team.delete_toast_success_title'),
          description: t('quality_page.team.delete_toast_success_description'),
        });
      } catch (error) {
        // Error is handled globally
      }
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">
            {t('quality_page.team.title')}
          </CardTitle>
          <CardDescription>
            {t('quality_page.team.description')}
          </CardDescription>
        </div>
        <Button size="sm" asChild>
          <Link href="/quality/team/add">
            <PlusCircle className="me-2 h-4 w-4" />
            {t('quality_page.team.add_button')}
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('quality_page.team.table.name')}</TableHead>
              <TableHead>{t('quality_page.team.table.role')}</TableHead>
              <TableHead className="text-right">
                {t('quality_page.table.actions')}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="h-24 text-center text-muted-foreground"
                >
                  <LoaderCircle className="mx-auto animate-spin" />
                </TableCell>
              </TableRow>
            ) : teamMembers && teamMembers.length > 0 ? (
              teamMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>{member.name}</TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/quality/team/edit/${member.id}`}>
                          <FilePen className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(member.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No team members found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function WorkSpecificationsTab() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const { toast } = useToast();
  
    const specsQuery = useMemoFirebase(
      () =>
        firestore
          ? query(collection(firestore, 'workSpecifications'), orderBy('createdAt', 'desc'))
          : null,
      [firestore]
    );
    const { data: specifications, isLoading } = useCollection<WorkSpecification>(specsQuery);
  
    const handleDelete = async (specId: string) => {
      if (!firestore) return;
      if (window.confirm(t('quality_page.specifications.delete_confirm'))) {
        try {
          await deleteDocumentNonBlocking(doc(firestore, 'workSpecifications', specId));
          toast({
            title: t('quality_page.specifications.delete_toast_success_title'),
            description: t('quality_page.specifications.delete_toast_success_description'),
          });
        } catch (error) {
          // Error is handled globally
        }
      }
    };
  
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">{t('quality_page.specifications.title')}</CardTitle>
            <CardDescription>{t('quality_page.specifications.description')}</CardDescription>
          </div>
          <Button size="sm" asChild>
            <Link href="/quality/specifications/add">
              <PlusCircle className="me-2 h-4 w-4" />
              {t('quality_page.specifications.add_button')}
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('quality_page.specifications.table.title')}</TableHead>
                <TableHead>{t('quality_page.specifications.table.type')}</TableHead>
                <TableHead>{t('quality_page.specifications.table.created_at')}</TableHead>
                <TableHead className="text-right">{t('quality_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                    <LoaderCircle className="mx-auto animate-spin" />
                  </TableCell>
                </TableRow>
              ) : specifications && specifications.length > 0 ? (
                specifications.map((spec) => (
                  <TableRow key={spec.id}>
                    <TableCell className="font-medium">{spec.title}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {t(`quality_page.specifications.types.${spec.type.toLowerCase()}` as any)}
                      </Badge>
                    </TableCell>
                    <TableCell>{dayjs(spec.createdAt.toDate()).format('YYYY-MM-DD')}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/quality/specifications/edit/${spec.id}`}>
                            <FilePen className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(spec.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No specifications found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
