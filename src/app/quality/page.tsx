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
import { qualityReports, nonConformanceReports } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLocale } from '@/hooks/use-locale';

export default function QualityPage() {
    const { t } = useLocale();

  return (
    <Tabs defaultValue="reports" className="flex flex-col gap-4">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="reports">{t('quality_page.tabs.reports')}</TabsTrigger>
          <TabsTrigger value="ncr">{t('quality_page.tabs.ncr')}</TabsTrigger>
        </TabsList>
        <div className="ms-auto flex items-center gap-2">
            <Button size="sm">
                <PlusCircle className="me-2 h-4 w-4" />
                {t('quality_page.add_report_button')}
            </Button>
        </div>
      </div>
      <TabsContent value="reports">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('quality_page.reports.title')}</CardTitle>
            <CardDescription>{t('quality_page.reports.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('quality_page.reports.table.project')}</TableHead>
                  <TableHead>{t('quality_page.reports.table.date')}</TableHead>
                  <TableHead>{t('quality_page.reports.table.inspector')}</TableHead>
                  <TableHead>{t('quality_page.reports.table.status')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {qualityReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.project}</TableCell>
                    <TableCell>{report.date}</TableCell>
                    <TableCell>{report.inspector}</TableCell>
                    <TableCell>
                      <Badge variant={report.status === 'Passed' ? 'default' : 'destructive'} className={report.status === 'Passed' ? 'bg-green-100 text-green-800' : ''}>
                        {t(`quality_page.reports.status.${report.status.toLowerCase()}`)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="ncr">
      <Card>
          <CardHeader>
            <CardTitle className="font-headline">{t('quality_page.ncr.title')}</CardTitle>
            <CardDescription>{t('quality_page.ncr.description')}</CardDescription>
          </CardHeader>
          <CardContent>
          <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('quality_page.ncr.table.id')}</TableHead>
                  <TableHead>{t('quality_page.ncr.table.project')}</TableHead>
                  <TableHead>{t('quality_page.ncr.table.date')}</TableHead>
                  <TableHead>{t('quality_page.ncr.table.status')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nonConformanceReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">{report.id}</TableCell>
                    <TableCell>{report.project}</TableCell>
                    <TableCell>{report.date}</TableCell>
                    <TableCell>
                      <Badge variant={report.status === 'Open' ? 'destructive' : 'secondary'}>
                        {t(`quality_page.ncr.status.${report.status.toLowerCase()}`)}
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
