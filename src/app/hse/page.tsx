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
import { PlusCircle, FilePen, Trash2, LoaderCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

export type Accident = {
  projectId: string;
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

export default function HsePage() {
  const { t } = useLocale();

  return (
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
        <AccidentsTab />
      </TabsContent>
      <TabsContent value="near_misses">
        <NearMissesTab />
      </TabsContent>
      <TabsContent value="work_permits">
        <WorkPermitsTab />
      </TabsContent>
    </Tabs>
  );
}

function AccidentsTab() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const accidentsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'accidents'), orderBy('accidentDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: accidents, isLoading } = useCollection<Accident>(accidentsQuery);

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
                <TableCell colSpan={5} className="h-60 text-center">
                  <LoaderCircle className="mx-auto animate-spin" />
                </TableCell>
              </TableRow>
            ) : accidents && accidents.length > 0 ? (
              accidents.map((accident) => (
                <TableRow key={accident.id}>
                  <TableCell className="font-medium">
                    {accident.projectId}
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

function NearMissesTab() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const nearMissesQuery = useMemoFirebase(
      () =>
        firestore
          ? query(collection(firestore, 'nearMisses'), orderBy('incidentDate', 'desc'))
          : null,
      [firestore]
    );
    const { data: nearMisses, isLoading } = useCollection<NearMiss>(nearMissesQuery);
  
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
                    {incident.projectId}
                  </TableCell>
                  <TableCell>{incident.incidentDate}</TableCell>
                  <TableCell>{incident.reportedBy}</TableCell>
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
  
  function WorkPermitsTab() {
    const { t } = useLocale();
    const firestore = useFirestore();
    const workPermitsQuery = useMemoFirebase(
      () =>
        firestore
          ? query(collection(firestore, 'workPermits'), orderBy('expiryDate', 'desc'))
          : null,
      [firestore]
    );
    const { data: workPermits, isLoading } = useCollection<WorkPermit>(workPermitsQuery);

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
                  <TableCell className="font-medium">{permit.projectId}</TableCell>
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
