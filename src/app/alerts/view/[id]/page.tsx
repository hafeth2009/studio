'use client';

import {
  useFirestore,
  useDoc,
  useCollection,
  useMemoFirebase,
  useUser,
  WithId,
} from '@/firebase';
import {
  doc,
  collection,
  query,
  orderBy,
  updateDoc,
  arrayUnion,
  addDoc,
  Timestamp,
} from 'firebase/firestore';
import { useParams } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Link from 'next/link';
import { Home, LoaderCircle, MessageCircle, Send } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';

dayjs.extend(relativeTime);

type Alert = {
  type: 'Alert' | 'Urgent';
  title: string;
  description: string;
  authorName: string;
  createdAt: { seconds: number; nanoseconds: number } | string;
  startDate: string;
  endDate?: string;
  readBy?: string[];
};

type Comment = {
    authorId: string;
    authorName: string;
    authorImage?: string;
    content: string;
    createdAt: Timestamp;
};

const commentFormSchema = z.object({
  comment: z.string().min(1, 'Comment cannot be empty'),
});

export default function ViewAlertPage() {
  const { t, locale } = useLocale();
  const firestore = useFirestore();
  const { user } = useUser();
  const params = useParams();
  const { toast } = useToast();
  const alertId = params.id as string;

  const alertDocRef = useMemoFirebase(
    () => (firestore && alertId ? doc(firestore, 'alerts', alertId) : null),
    [firestore, alertId]
  );
  const { data: alert, isLoading: isLoadingAlert } = useDoc<Alert>(alertDocRef);

  const commentsQuery = useMemoFirebase(
    () =>
      firestore && alertId
        ? query(collection(firestore, 'alerts', alertId, 'comments'), orderBy('createdAt', 'asc'))
        : null,
    [firestore, alertId]
  );
  const { data: comments, isLoading: isLoadingComments } = useCollection<Comment>(commentsQuery);

  const form = useForm<z.infer<typeof commentFormSchema>>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: {
      comment: '',
    },
  });

  // Mark alert as read
  useEffect(() => {
    if (alertDocRef && user && alert && !alert.readBy?.includes(user.uid)) {
      updateDoc(alertDocRef, {
        readBy: arrayUnion(user.uid),
      });
    }
  }, [alertDocRef, user, alert]);
  
  const formatDate = (date: any) => {
    if (!date) return '';
    if (date.seconds) return dayjs.unix(date.seconds).locale(locale).fromNow();
    if (date instanceof Timestamp) return dayjs(date.toDate()).locale(locale).fromNow();
    return dayjs(date).locale(locale).fromNow();
  };

  const onCommentSubmit = async (values: z.infer<typeof commentFormSchema>) => {
    if (!firestore || !user || !alertId) return;

    const commentsCollection = collection(firestore, 'alerts', alertId, 'comments');
    try {
        await addDoc(commentsCollection, {
            content: values.comment,
            authorId: user.uid,
            authorName: user.displayName || user.email,
            authorImage: user.photoURL,
            createdAt: Timestamp.now(),
        });
        form.reset();
    } catch(e) {
        console.error("Error adding comment: ", e);
        toast({
            variant: "destructive",
            title: t('alerts_page.view.comment_error_title'),
        });
    }
  };


  if (isLoadingAlert) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
      </div>
    );
  }

  if (!alert) {
    return (
        <div className="flex h-64 flex-col items-center justify-center gap-4 text-center">
            <p className="text-lg font-semibold">{t('alerts_page.view.not_found')}</p>
            <Button asChild>
                <Link href="/alerts">{t('alerts_page.view.back_to_alerts')}</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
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
              <BreadcrumbLink asChild>
                <Link href="/alerts">{t('nav.alerts_news')}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{alert.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">{alert.title}</CardTitle>
          <CardDescription>
            {t('alerts_page.table.author_and_date', {
                author: alert.authorName,
                date: dayjs(alert.startDate).format('YYYY-MM-DD'),
            })}
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="whitespace-pre-wrap">{alert.description}</p>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <MessageCircle className="size-5" />
            {t('alerts_page.view.comments')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-4 max-h-96 overflow-y-auto p-1">
                {isLoadingComments ? (
                     <div className="flex justify-center p-4"><LoaderCircle className="animate-spin" /></div>
                ) : comments && comments.length > 0 ? (
                    comments.map(comment => (
                        <div key={comment.id} className="flex items-start gap-3">
                            <Avatar className="size-8">
                                <AvatarImage src={comment.authorImage || ''} />
                                <AvatarFallback>{comment.authorName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 rounded-md border bg-muted/50 p-3">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold">{comment.authorName}</p>
                                    <p className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</p>
                                </div>
                                <p className="text-sm">{comment.content}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="py-4 text-center text-sm text-muted-foreground">{t('alerts_page.view.no_comments')}</p>
                )}
            </div>
            {user && (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onCommentSubmit)} className="flex items-start gap-2">
                        <Avatar className="size-10">
                            <AvatarImage src={user.photoURL || undefined}/>
                            <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                        <FormField control={form.control} name="comment" render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Textarea placeholder={t('alerts_page.view.add_comment_placeholder')} {...field} rows={2}/>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="flex justify-end">
                            <Button type="submit" size="sm" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? <LoaderCircle className="me-2 size-4 animate-spin" /> : <Send className="me-2 size-4" />}
                                {t('alerts_page.view.post_comment')}
                            </Button>
                        </div>
                        </div>
                    </form>
                </Form>
            )}
        </CardContent>
       </Card>
    </div>
  );
}
