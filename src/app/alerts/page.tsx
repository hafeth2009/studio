'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/hooks/use-locale';
import { alerts } from '@/lib/data';
import { Archive, FileText, Plus } from 'lucide-react';

export default function AlertsPage() {
  const { t } = useLocale();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('alerts_page.title')}
      </h1>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <Button>
                <Archive className="me-2" />
                {t('alerts_page.archive_button')}
            </Button>
            <Button variant="secondary">
                <Plus className="me-2" />
                {t('alerts_page.add_button')}
            </Button>
        </div>
        <div className="flex items-center gap-1">
            <Input
                id="alerts-search"
                placeholder={t('alerts_page.search_placeholder')}
            />
            <Button variant="outline">{t('alerts_page.search_button')}</Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-16"></TableHead>
                <TableHead>{t('alerts_page.table.title')}</TableHead>
                <TableHead>{t('alerts_page.table.start_date')}</TableHead>
                <TableHead>{t('alerts_page.table.end_date')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell>
                    <div className="flex items-center justify-center">
                      <FileText className="text-primary" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 flex-shrink-0 rounded-full bg-green-500"></div>
                      <div>
                        <p className="font-medium text-foreground">
                          <span className="font-bold text-primary">
                            {alert.type === 'تنبيه' ? t('alerts_page.types.alert') : t('alerts_page.types.urgent')}:
                          </span>{' '}
                          {alert.title.includes('برنامج') ? `${t('alerts_page.table.program')} ${alert.title.split(' ')[1]}` : alert.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t('alerts_page.table.added_by', {
                            author: alert.author,
                            time: alert.time,
                            date: alert.date,
                          })}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{alert.startDate}</TableCell>
                  <TableCell>
                    {alert.endDate === 'غير محدد'
                      ? t('alerts_page.table.undefined')
                      : alert.endDate}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
