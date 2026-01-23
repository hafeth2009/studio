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
import {
  Archive,
  FileText,
  LoaderCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
  WithId,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, doc, query, orderBy } from 'firebase/firestore';
import dayjs from 'dayjs';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export type Alert = {
  type: 'Alert' | 'Urgent';
  title: string;
  authorName: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  } | string;
  startDate: string;
  endDate?: string;
};

export default function AlertsPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const alertsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'alerts'), orderBy('createdAt', 'desc'))
        : null,
    [firestore]
  );
  const { data: alerts, isLoading } = useCollection<Alert>(alertsQuery);

  const handleDelete = async (alertId: string) => {
    if (!firestore) return;
    if (window.confirm(t('alerts_page.delete_confirm'))) {
      try {
        await deleteDocumentNonBlocking(doc(firestore, 'alerts', alertId));
        toast({
          title: t('alerts_page.delete_toast.success_title'),
          description: t('alerts_page.delete_toast.success_description'),
        });
      } catch (error) {
        // Error is handled globally by FirebaseErrorListener
      }
    }
  };

  const formatDate = (date: any) => {
    if (!date) return t('alerts_page.table.undefined');
    if (typeof date === 'string') return dayjs(date).format('YYYY-MM-DD');
    if (date.seconds) return dayjs.unix(date.seconds).format('YYYY-MM-DD HH:mm');
    return t('alerts_page.table.undefined');
  };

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
          <Button asChild variant="secondary">
            <Link href="/alerts/add">
              <Plus className="me-2" />
              {t('alerts_page.add_button')}
            </Link>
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
                <TableHead className="text-center">{t('alerts_page.table.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-60 text-center text-muted-foreground"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <LoaderCircle className="h-5 w-5 animate-spin" />
                      <span>{t('projects_page.loading')}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : alerts && alerts.length > 0 ? (
                alerts.map((alert) => (
                  <TableRow key={alert.id}>
                    <TableCell>
                      <div className="flex items-center justify-center">
                        <FileText className="text-primary" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-2 w-2 flex-shrink-0 rounded-full ${
                            alert.type === 'Urgent'
                              ? 'bg-destructive'
                              : 'bg-green-500'
                          }`}
                        ></div>
                        <div>
                          <p className="font-medium text-foreground">
                            <span className="font-bold text-primary">
                              {t(
                                `alerts_page.types.${alert.type.toLowerCase()}`
                              )}
                              :
                            </span>{' '}
                            {alert.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t('alerts_page.table.author_and_date', {
                              author: alert.authorName,
                              date: formatDate(alert.createdAt),
                            })}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{dayjs(alert.startDate).format('YYYY-MM-DD')}</TableCell>
                    <TableCell>
                      {alert.endDate
                        ? dayjs(alert.endDate).format('YYYY-MM-DD')
                        : t('alerts_page.table.undefined')}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(alert.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-60 text-center text-muted-foreground"
                  >
                    {t('alerts_page.no_data')}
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
