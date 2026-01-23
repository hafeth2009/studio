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
import { accidents, nearMisses, workPermits } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, FilePenLine, Trash2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';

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
            <Button size="sm">
              <PlusCircle className="me-2 h-4 w-4" />
              {t('hse_page.accidents.add_button')}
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
                {accidents.map((accident) => (
                  <TableRow key={accident.id}>
                    <TableCell className="font-medium">
                      {accident.project}
                    </TableCell>
                    <TableCell>{accident.date}</TableCell>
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
                          `hse_page.severity.${accident.severity.toLowerCase()}`
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>{accident.description}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <FilePenLine className="h-4 w-4" />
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="near_misses">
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
            <Button size="sm">
              <PlusCircle className="me-2 h-4 w-4" />
              {t('hse_page.near_misses.add_button')}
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
                {nearMisses.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-medium">
                      {incident.project}
                    </TableCell>
                    <TableCell>{incident.date}</TableCell>
                    <TableCell>{incident.reportedBy}</TableCell>
                    <TableCell>{incident.description}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <FilePenLine className="h-4 w-4" />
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="work_permits">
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
                {workPermits.map((permit) => (
                  <TableRow key={permit.id}>
                    <TableCell className="font-medium">{permit.project}</TableCell>
                    <TableCell>{permit.type}</TableCell>
                    <TableCell>{permit.expiryDate}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          permit.status === 'Active' ? 'default' : 'secondary'
                        }
                      >
                        {t(
                          `hse_page.work_permits.status.${permit.status.toLowerCase()}`
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <FilePenLine className="h-4 w-4" />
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
