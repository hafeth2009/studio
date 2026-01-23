'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useFirestore, useDoc, useMemoFirebase, useCollection, addDocumentNonBlocking } from '@/firebase';
import { doc, setDoc, collection } from 'firebase/firestore';
import { useParams, useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useLocale } from '@/hooks/use-locale';
import { Home, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

type Team = {
  name: string;
  description?: string;
  supervisorId?: string;
  siteEngineerId?: string;
  driverId?: string;
  vehiclePlateNumber?: string;
  employeeIds?: string[];
};

const formSchema = z.object({
  name: z.string().min(1, 'Team name is required'),
  description: z.string().optional(),
  supervisorId: z.string().min(1, 'Supervisor is required'),
  siteEngineerId: z.string().optional(),
  driverId: z.string().optional(),
  vehiclePlateNumber: z.string().optional(),
  employeeIds: z.array(z.string()).default([]),
});

type FormData = z.infer<typeof formSchema>;

export default function EditTeamPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const teamId = params.id as string;

  const teamDocRef = useMemoFirebase(() => (firestore && teamId ? doc(firestore, 'teams', teamId) : null), [firestore, teamId]);
  const { data: team, isLoading: isLoadingTeam } = useDoc<Team>(teamDocRef);

  const employeesQuery = useMemoFirebase(() => (firestore ? collection(firestore, 'employees') : null), [firestore]);
  const { data: employees, isLoading: isLoadingEmployees } = useCollection(employeesQuery);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      supervisorId: '',
      siteEngineerId: '',
      driverId: '',
      vehiclePlateNumber: '',
      employeeIds: [],
    },
  });

  useEffect(() => {
    if (team) {
      form.reset(team);
    }
  }, [team, form]);

  const onSubmit = async (values: FormData) => {
    if (!teamDocRef) return;
    try {
      await setDoc(teamDocRef, values, { merge: true });
      toast({
        title: t('teams_page.edit_page.toast.success_title'),
        description: t('teams_page.edit_page.toast.success_description'),
      });
      router.push('/teams');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message,
      });
    }
  };

  const isLoading = isLoadingTeam || isLoadingEmployees;

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <LoaderCircle className="animate-spin" />
        <span className="ms-2">{t('teams_page.edit_page.loading')}</span>
      </div>
    );
  }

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
              <Link href="/teams">{t('nav.teams')}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{t('teams_page.edit_page.breadcrumb')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-semibold text-primary">
            {t('teams_page.edit_page.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('teams_page.add_page.form.name')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('teams_page.add_page.form.name_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('teams_page.add_page.form.description')}</FormLabel>
                      <FormControl>
                        <Textarea placeholder={t('teams_page.add_page.form.description_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="supervisorId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('teams_page.add_page.form.supervisor')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('teams_page.add_page.form.supervisor_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {employees?.map((emp) => (
                            <SelectItem key={emp.id} value={emp.id}>{emp.nameAr}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="siteEngineerId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('teams_page.add_page.form.site_engineer')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ''} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('teams_page.add_page.form.site_engineer_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           <SelectItem value="">{t('teams_page.add_page.form.site_engineer_placeholder')}</SelectItem>
                          {employees?.map((emp) => (
                            <SelectItem key={emp.id} value={emp.id}>{emp.nameAr}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="driverId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('teams_page.add_page.form.driver')}</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || ''} dir={dir}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t('teams_page.add_page.form.driver_placeholder')} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="">{t('teams_page.add_page.form.driver_placeholder')}</SelectItem>
                          {employees?.map((emp) => (
                            <SelectItem key={emp.id} value={emp.id}>{emp.nameAr}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="vehiclePlateNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('teams_page.add_page.form.vehicle_plate')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('teams_page.add_page.form.vehicle_plate_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <FormField
                control={form.control}
                name="employeeIds"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-base">{t('teams_page.add_page.form.team_members')}</FormLabel>
                    </div>
                    <ScrollArea className="h-72 w-full rounded-md border">
                        <div className="p-4 space-y-4">
                        {employees?.map((employee) => (
                          <FormField
                            key={employee.id}
                            control={form.control}
                            name="employeeIds"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={employee.id}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(employee.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...(field.value ?? []), employee.id])
                                          : field.onChange(
                                              field.value?.filter((value) => value !== employee.id)
                                            );
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal">{employee.nameAr} - {employee.jobTitle}</FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                        </div>
                    </ScrollArea>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  {t('teams_page.add_page.form.cancel_button')}
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <LoaderCircle className="me-2 size-4 animate-spin" />}
                  {t('teams_page.edit_page.form.save_button')}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
