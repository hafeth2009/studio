'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import { collection, orderBy, query, writeBatch, doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';
import { Home, LoaderCircle, Search } from 'lucide-react';
import type { Measurement } from '@/app/projects/page';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const assaySchema = z.object({
  assayId: z.string(),
  measurementNumber: z.string(),
  name: z.string(),
  district: z.string(),
  amount: z.number(),
  incentive: z.coerce.number().default(0),
  fine: z.coerce.number().default(0),
  selected: z.boolean().default(false),
});

const formSchema = z
  .object({
    invoiceNumber: z.string().optional(),
    invoiceDate: z.string().optional(),
    extractNumber: z.string().min(1, 'extracts_page.add.validation.number_required'),
    extractDate: z.string().min(1, 'extracts_page.add.validation.date_required'),
    status: z
      .enum(['riyadh_electric_admin', 'financial_accounts', 'paid'])
      .default('riyadh_electric_admin'),
    statusDate1: z.string().optional(),
    statusDate2: z.string().optional(),
    payDate: z.string().optional(),
    discount: z.coerce.number().default(0),
    increase: z.coerce.number().default(0),
    settlement: z.coerce.number().default(0),
    assays: z.array(assaySchema),
  })
  .refine((data) => data.assays.some((assay) => assay.selected), {
    message: 'extracts_page.add.validation.assay_required',
    path: ['assays'],
  });

type FormData = z.infer<typeof formSchema>;

export default function AddExtractPage() {
  const { t } = useLocale();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = React.useState('');

  const projectsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'projects'), orderBy('receiptDate', 'desc'))
        : null,
    [firestore]
  );
  const { data: projects, isLoading } = useCollection<Measurement>(projectsQuery);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      extractNumber: '',
      extractDate: '',
      status: 'riyadh_electric_admin',
      assays: [],
    },
  });

  const { fields, replace } = useFieldArray({
    control: form.control,
    name: 'assays',
  });

  React.useEffect(() => {
    if (projects) {
      const assaysData = projects.map((p) => ({
        assayId: p.id,
        measurementNumber: p.measurementNumber,
        name: p.name,
        district: p.district,
        amount:
          (p.itemsCount || 0) * 100 + (p.completionPercentage || 0) * 10,
        incentive: 0,
        fine: 0,
        selected: false,
      }));
      replace(assaysData);
    }
  }, [projects, replace]);

  const onSubmit = async (values: FormData) => {
    if (!firestore) return;

    const selectedAssays = values.assays.filter((a) => a.selected);
    const measurementsCount = selectedAssays.length;
    const totalAmount = selectedAssays.reduce(
        (acc, assay) => acc + (assay.amount || 0) + (assay.incentive || 0) - (assay.fine || 0),
        0
    );

    try {
        const extractData = {
            invoiceNumber: values.invoiceNumber || '',
            invoiceDate: values.invoiceDate ? new Date(values.invoiceDate) : null,
            extractNumber: values.extractNumber,
            extractDate: new Date(values.extractDate),
            status: values.status,
            statusDate1: values.statusDate1 ? new Date(values.statusDate1) : null,
            statusDate2: values.statusDate2 ? new Date(values.statusDate2) : null,
            payDate: values.payDate ? new Date(values.payDate) : null,
            discount: values.discount || 0,
            increase: values.increase || 0,
            settlement: values.settlement || 0,
            measurementsCount: measurementsCount,
            totalAmount: totalAmount,
            createdAt: new Date(),
        };

      const batch = writeBatch(firestore);
      const newExtractRef = doc(collection(firestore, 'extracts'));

      batch.set(newExtractRef, extractData);
      
      const itemsCollectionRef = collection(newExtractRef, 'items');
      for (const assay of selectedAssays) {
        const newItemRef = doc(itemsCollectionRef);
        batch.set(newItemRef, {
          assayId: assay.assayId,
          incentive: assay.incentive || 0,
          fine: assay.fine || 0,
          amount: assay.amount || 0,
        });
      }

      await batch.commit();

      toast({
        title: t('extracts_page.add.toast.success_title'),
        description: t('extracts_page.add.toast.success_description'),
      });
      router.push('/extracts');
    } catch (error) {
        console.error("Error adding extract: ", error);
        toast({
            variant: "destructive",
            title: t('extracts_page.add.toast.error_title'),
            description: (error as Error).message || t('extracts_page.add.toast.error_description')
        });
    }
  };


  return (
    <div className="flex flex-col gap-6">
      <header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">
                {t('nav.main_screen')}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/extracts">
                {t('nav.extracts_list')}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{t('extracts_page.add.title')}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </header>

      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('extracts_page.add.title')}
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-2 gap-x-16 gap-y-4">
                <div className="flex flex-col justify-between gap-4">
                    <FormField control={form.control} name="invoiceDate" render={({ field }) => (
                         <FormItem className="grid grid-cols-3 items-center">
                            <FormLabel className="text-end">{t('extracts_page.add.form.invoice_date')}</FormLabel>
                            <div className="col-span-2"><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></div>
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="extractDate" render={({ field }) => (
                         <FormItem className="grid grid-cols-3 items-center">
                            <FormLabel className="text-end">{t('extracts_page.add.form.extract_date')}</FormLabel>
                            <div className="col-span-2"><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></div>
                        </FormItem>
                    )} />
                </div>

                <div className="flex flex-col justify-between gap-4">
                    <FormField control={form.control} name="invoiceNumber" render={({ field }) => (
                        <FormItem className="grid grid-cols-3 items-center">
                            <FormLabel className="text-end">{t('extracts_page.add.form.invoice_number')}</FormLabel>
                            <div className="col-span-2"><FormControl><Input {...field} placeholder={t('extracts_page.add.form.invoice_number')} /></FormControl><FormMessage /></div>
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="extractNumber" render={({ field }) => (
                         <FormItem className="grid grid-cols-3 items-center">
                            <FormLabel className="text-end">{t('extracts_page.add.form.extract_number')}</FormLabel>
                            <div className="col-span-2"><FormControl><Input {...field} placeholder={t('extracts_page.add.form.extract_number')} /></FormControl><FormMessage /></div>
                        </FormItem>
                    )} />
                </div>
            </div>
            
            <Separator />

            <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                    <FormItem>
                        <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1"
                            dir="rtl"
                        >
                            <div className="grid grid-cols-3 items-center gap-4">
                                <FormField control={form.control} name="statusDate1" render={({ field: dateField }) => (
                                    <FormItem className="col-start-2">
                                        <div className="relative">
                                            <FormLabel className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-1 text-xs text-muted-foreground">{t('extracts_page.add.form.date')}</FormLabel>
                                            <FormControl><Input type="date" {...dateField} /></FormControl>
                                        </div>
                                    </FormItem>
                                )}/>
                                <div className="flex items-center justify-end gap-4">
                                    <FormLabel htmlFor="status-1" className="text-base">{t('extracts_page.add.form.riyadh_admin')}</FormLabel>
                                    <FormControl><RadioGroupItem value="riyadh_electric_admin" id="status-1" /></FormControl>
                                </div>
                            </div>
                             <div className="grid grid-cols-3 items-center gap-4">
                                <FormField control={form.control} name="statusDate2" render={({ field: dateField }) => (
                                    <FormItem className="col-start-2">
                                        <FormControl><Input type="date" {...dateField} /></FormControl>
                                    </FormItem>
                                )}/>
                                <div className="flex items-center justify-end gap-4">
                                    <FormLabel htmlFor="status-2" className="text-base">{t('extracts_page.add.form.financial_accounts')}</FormLabel>
                                    <FormControl><RadioGroupItem value="financial_accounts" id="status-2" /></FormControl>
                                </div>
                            </div>
                             <div className="grid grid-cols-3 items-center gap-4">
                                 <FormField control={form.control} name="payDate" render={({ field: dateField }) => (
                                    <FormItem className="col-start-2">
                                        <FormControl><Input type="date" {...dateField} /></FormControl>
                                    </FormItem>
                                )}/>
                                <div className="flex items-center justify-end gap-4">
                                    <FormLabel htmlFor="status-3" className="text-base">{t('extracts_page.add.form.paid')}</FormLabel>
                                     <FormControl><RadioGroupItem value="paid" id="status-3" /></FormControl>
                                </div>
                            </div>
                        </RadioGroup>
                         <FormMessage />
                    </FormItem>
                )}
            />

            <Separator />
          
            <div className="grid grid-cols-3 gap-8">
                 <FormField control={form.control} name="discount" render={({ field }) => (
                    <FormItem className="grid grid-cols-2 items-center">
                        <FormLabel className="text-end">{t('extracts_page.add.form.discounts')}</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="increase" render={({ field }) => (
                    <FormItem className="grid grid-cols-2 items-center">
                        <FormLabel className="text-end">{t('extracts_page.add.form.incentives')}</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="settlement" render={({ field }) => (
                    <FormItem className="grid grid-cols-2 items-center">
                        <FormLabel className="text-end">{t('extracts_page.add.form.settlement')}</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl><FormMessage />
                    </FormItem>
                )} />
            </div>

            <Separator />

          <Card>
            <CardHeader>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:right-2.5 rtl:left-auto" />
                    <Input
                        placeholder={t('extracts_page.add.search_assay_placeholder')}
                        className="w-full ps-8 md:w-1/3"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                 <FormMessage>{form.formState.errors.assays?.message || form.formState.errors.assays?.root?.message}</FormMessage>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-96">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12"><Checkbox onCheckedChange={checked => {
                        const newAssays = form.getValues('assays').map(a => ({...a, selected: !!checked}));
                        replace(newAssays);
                      }} /></TableHead>
                      <TableHead>{t('extracts_page.add.table.assay_number')}</TableHead>
                      <TableHead>{t('extracts_page.add.table.name')}</TableHead>
                      <TableHead>{t('extracts_page.add.table.district')}</TableHead>
                      <TableHead>{t('extracts_page.add.table.amount')}</TableHead>
                      <TableHead>{t('extracts_page.add.table.incentive')}</TableHead>
                      <TableHead>{t('extracts_page.add.table.fine')}</TableHead>
                      <TableHead>{t('extracts_page.add.table.total')}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                        <TableRow><TableCell colSpan={8} className="h-60 text-center"><LoaderCircle className="animate-spin mx-auto"/></TableCell></TableRow>
                    ) : fields.length > 0 ? (
                        fields.map((field, index) => {
                            const assay = form.watch(`assays.${index}`);
                            if (searchTerm && !assay.measurementNumber.includes(searchTerm)) {
                                return null;
                            }
                            const total = (assay.amount || 0) + (assay.incentive || 0) - (assay.fine || 0);
                            return (
                                <TableRow key={field.id}>
                                    <TableCell><FormField control={form.control} name={`assays.${index}.selected`} render={({field: checkboxField}) => (
                                        <FormItem><FormControl><Checkbox checked={checkboxField.value} onCheckedChange={checkboxField.onChange} /></FormControl></FormItem>
                                    )}/></TableCell>
                                    <TableCell>{field.measurementNumber}</TableCell>
                                    <TableCell>{field.name}</TableCell>
                                    <TableCell>{field.district}</TableCell>
                                    <TableCell>{field.amount.toFixed(2)}</TableCell>
                                    <TableCell><FormField control={form.control} name={`assays.${index}.incentive`} render={({field: inputField}) => (
                                        <FormItem><FormControl><Input type="number" className="w-24" {...inputField} /></FormControl></FormItem>
                                    )}/></TableCell>
                                    <TableCell><FormField control={form.control} name={`assays.${index}.fine`} render={({field: inputField}) => (
                                        <FormItem><FormControl><Input type="number" className="w-24" {...inputField} /></FormControl></FormItem>
                                    )}/></TableCell>
                                    <TableCell>{total.toFixed(2)}</TableCell>
                                </TableRow>
                            )
                        })
                    ) : (
                         <TableRow><TableCell colSpan={8} className="h-60 text-center text-muted-foreground">{t('projects_page.no_data')}</TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>

          <div className="flex justify-start gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              {t('extracts_page.add.form.cancel_button')}
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <LoaderCircle className="me-2 size-4 animate-spin" />
              )}
              {t('extracts_page.add.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

    