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
import { PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';

export default function HsePage() {
    const { t } = useLocale();

  return (
    <Tabs defaultValue="accidents" className="flex flex-col gap-4">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="accidents">{t('hse_page.tabs.accidents')}</TabsTrigger>
          <TabsTrigger value="near_misses">{t('hse_page.tabs.near_misses')}</TabsTrigger>
          <TabsTrigger value="work_permits">{t('hse_page.tabs.work_permits')}</TabsTrigger>
        </TabsList>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('hse_page.add_report_button')}
            </Button>
        </div>
      </div>
      <TabsContent value="accidents">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('hse_page.accidents.title')}</CardTitle>
            <CardDescription>{t('hse_page.accidents.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('hse_page.accidents.table.project')}</TableHead>
                  <TableHead>{t('hse_page.accidents.table.date')}</TableHead>
                  <TableHead>{t('hse_page.accidents.table.severity')}</TableHead>
                  <TableHead>{t('hse_page.accidents.table.description')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {accidents.map((accident) => (
                  <TableRow key={accident.id}>
                    <TableCell className="font-medium">{accident.project}</TableCell>
                    <TableCell>{accident.date}</TableCell>
                    <TableCell>
                      <Badge variant={accident.severity === 'High' ? 'destructive' : accident.severity === 'Medium' ? 'secondary' : 'outline'}>
                         {t(`hse_page.severity.${accident.severity.toLowerCase()}`)}
                      </Badge>
                    </TableCell>
                    <TableCell>{accident.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="near_misses">
      <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('hse_page.near_misses.title')}</CardTitle>
            <CardDescription>{t('hse_page.near_misses.description')}</CardDescription>
          </CardHeader>
          <CardContent>
          <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('hse_page.near_misses.table.project')}</TableHead>
                  <TableHead>{t('hse_page.near_misses.table.date')}</TableHead>
                  <TableHead>{t('hse_page.near_misses.table.reported_by')}</TableHead>
                  <TableHead>{t('hse_page.near_misses.table.description')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nearMisses.map((incident) => (
                  <TableRow key={incident.id}>
                    <TableCell className="font-medium">{incident.project}</TableCell>
                    <TableCell>{incident.date}</TableCell>
                    <TableCell>{incident.reportedBy}</TableCell>
                    <TableCell>{incident.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="work_permits">
      <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('hse_page.work_permits.title')}</CardTitle>
            <CardDescription>{t('hse_page.work_permits.description')}</CardDescription>
          </CardHeader>
          <CardContent>
          <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('hse_page.work_permits.table.project')}</TableHead>
                  <TableHead>{t('hse_page.work_permits.table.type')}</TableHead>
                  <TableHead>{t('hse_page.work_permits.table.expiry_date')}</TableHead>
                  <TableHead>{t('hse_page.work_permits.table.status')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workPermits.map((permit) => (
                  <TableRow key={permit.id}>
                    <TableCell className="font-medium">{permit.project}</TableCell>
                    <TableCell>{permit.type}</TableCell>
                    <TableCell>{permit.expiryDate}</TableCell>
                    <TableCell>
                        <Badge variant={permit.status === 'Active' ? 'default' : 'secondary'}>
                            {t(`hse_page.work_permits.status.${permit.status.toLowerCase()}`)}
                        </Badge>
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
