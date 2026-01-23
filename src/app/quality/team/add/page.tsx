'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { Home, LoaderCircle } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  role: z.enum([
    'Quality Engineer',
    'Electrical Works Supervisor',
    'Civil Works Supervisor',
  ]),
});

type FormData = z.infer<typeof formSchema>;

export default function AddQualityTeamMemberPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      role: 'Quality Engineer',
    },
  });

  const onSubmit = (values: FormData) => {
    if (!firestore) return;
    const teamCollection = collection(firestore, 'qualityTeam');
    addDocumentNonBlocking(teamCollection, values);
    toast({
      title: t('quality_page.team_add_page.toast.success_title'),
      description: t('quality_page.team_add_page.toast.success_description'),
    });
    router.push('/quality');
  };

  return (
    <div className="flex flex-col gap-6">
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
              <Link href="/quality">{t('nav.quality')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('quality_page.team_add_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('quality_page.team_add_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="max-w-lg space-y-8"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('quality_page.team_add_page.form.name')}</FormLabel>
                    <FormControl>
                      <Input placeholder={t('quality_page.team_add_page.form.name_placeholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('quality_page.team_add_page.form.role')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      dir={dir}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t('quality_page.team_add_page.form.role_placeholder')}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Quality Engineer">
                          {t('quality_page.team_add_page.form.roles.quality_engineer')}
                        </SelectItem>
                        <SelectItem value="Electrical Works Supervisor">
                          {t('quality_page.team_add_page.form.roles.electrical_supervisor')}
                        </SelectItem>
                        <SelectItem value="Civil Works Supervisor">
                          {t('quality_page.team_add_page.form.roles.civil_supervisor')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  {t('quality_page.team_add_page.form.cancel_button')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && (
                    <LoaderCircle className="me-2 size-4 animate-spin" />
                  )}
                  {t('quality_page.team_add_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
