'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  useFirestore,
  useDoc,
  useMemoFirebase,
  setDocumentNonBlocking,
} from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoaderCircle, ImageIcon, FilePen } from 'lucide-react';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  brandName: z.string().optional(),
  companyName: z.string(),
  crNumber: z.string(),
  contractorNumber: z.string(),
  address: z.string().optional(),
  city: z.string().optional(),
  neighborhood: z.string().optional(),
  street: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  logoUrl: z.string().optional(),
});

export type CompanyProfile = z.infer<typeof formSchema>;

export default function CompanyInformationPage() {
  const { t, dir } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState<string | null>(null);


  const docRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data, isLoading } = useDoc<CompanyProfile>(docRef);

  const form = useForm<CompanyProfile>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      brandName: 'ERP',
      companyName: '',
      crNumber: '',
      contractorNumber: '',
      address: '',
      city: '',
      neighborhood: '',
      street: '',
      phone: '',
      email: '',
      logoUrl: '',
    },
  });

  useEffect(() => {
    if (data) {
      form.reset(data);
      if (data.logoUrl) {
        setLogoUrl(data.logoUrl);
      }
    }
  }, [data, form]);
  
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            setLogoUrl(event.target?.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  const onSubmit = (values: CompanyProfile) => {
    if (!docRef) return;
    setDocumentNonBlocking(docRef, {...values, logoUrl: logoUrl}, { merge: true });
    toast({
      title: t('company_information_page.toast.success_title'),
      description: t('company_information_page.toast.success_description'),
    });
    router.push('/');
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-2xl font-semibold text-primary">
        {t('company_information_page.title')}
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>{t('company_information_page.logo.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col items-center gap-4">
                        <div className="relative size-48 rounded-md border bg-muted/50">
                            {logoUrl ? (
                            <Image
                                src={logoUrl}
                                alt={t('company_information_page.logo.alt')}
                                fill
                                className="rounded-md object-contain"
                            />
                            ) : (
                            <div className="flex size-full items-center justify-center">
                                <ImageIcon className="size-16 text-muted-foreground" />
                            </div>
                            )}
                        </div>
                        <Label htmlFor="logo-upload" className={cn(buttonVariants({ variant: 'outline' }), 'cursor-pointer')}>
                            <FilePen className="me-2" />
                            {t('company_information_page.logo.button')}
                        </Label>
                        <Input
                            id="logo-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleLogoChange}
                            className="sr-only"
                        />
                    </div>
                </CardContent>
            </Card>

          <Tabs defaultValue="company_info" dir={dir}>
            <TabsList>
              <TabsTrigger value="company_info">
                {t('company_information_page.tabs.company_info')}
              </TabsTrigger>
              <TabsTrigger value="contact_info">
                {t('company_information_page.tabs.contact_info')}
              </TabsTrigger>
            </TabsList>
            <Card>
              <CardContent className="p-6">
                {isLoading ? (
                  <div className="flex h-64 items-center justify-center">
                    <LoaderCircle className="animate-spin" />
                  </div>
                ) : (
                  <>
                    <TabsContent value="company_info">
                      <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
                        <div className="space-y-6">
                           <FormField
                            control={form.control}
                            name="brandName"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.brand_name')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                           <FormField
                            control={form.control}
                            name="companyName"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.company_name')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.address')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                           <FormField
                            control={form.control}
                            name="neighborhood"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.neighborhood')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                           <FormField
                            control={form.control}
                            name="contractorNumber"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.contractor_number')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>
                        <div className="space-y-6">
                           <FormField
                            control={form.control}
                            name="crNumber"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.cr_number')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.city')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="street"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.street')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="contact_info">
                       <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
                         <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.phone')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                           <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem className="grid grid-cols-3 items-center">
                                <FormLabel className="text-end me-4">{t('company_information_page.form.email')}</FormLabel>
                                <FormControl className="col-span-2">
                                  <Input type="email" {...field} />
                                </FormControl>
                              </FormItem>
                            )}
                          />
                       </div>
                    </TabsContent>
                  </>
                )}
              </CardContent>
            </Card>
          </Tabs>

          <div className="flex justify-start">
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting && (
                <LoaderCircle className="me-2 size-4 animate-spin" />
              )}
              {t('company_information_page.form.save_button')}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

