'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useFirestore, useDoc, useMemoFirebase, setDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';

const PROFILE_DOC_ID = 'main';

export type CompanyProfile = {
  companyName: string;
  crNumber: string;
  contractorNumber: string;
};

interface CompanyProfileDialogProps {
  children: React.ReactNode;
}

export function CompanyProfileDialog({ children }: CompanyProfileDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { t } = useLocale();
  const firestore = useFirestore();
  const { toast } = useToast();

  const profileSchema = z.object({
    companyName: z.string().min(1, t('dashboard.company_profile.validation.companyName_required')),
    crNumber: z.string().min(1, t('dashboard.company_profile.validation.crNumber_required')),
    contractorNumber: z.string().min(1, t('dashboard.company_profile.validation.contractorNumber_required')),
  });

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', PROFILE_DOC_ID) : null),
    [firestore]
  );
  const { data: profile, isLoading } = useDoc<CompanyProfile>(profileDocRef);

  const form = useForm<CompanyProfile>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      companyName: '',
      crNumber: '',
      contractorNumber: '',
    },
  });

  React.useEffect(() => {
    if (profile) {
      form.reset(profile);
    }
  }, [profile, form]);

  const onSubmit = async (values: CompanyProfile) => {
    if (!profileDocRef) return;
    await setDocumentNonBlocking(profileDocRef, values, { merge: true });
    toast({
      title: t('dashboard.company_profile.toast.success_title'),
      description: t('dashboard.company_profile.toast.success_description'),
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('dashboard.company_profile.dialog_title')}</DialogTitle>
          <DialogDescription>{t('dashboard.company_profile.dialog_description')}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {isLoading ? (
              <div className="flex h-32 items-center justify-center">
                <LoaderCircle className="animate-spin" />
              </div>
            ) : (
              <>
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('dashboard.company_info.company_name')}</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder={t('dashboard.company_info.company_name')} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="crNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('dashboard.company_info.cr_number')}</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder={t('dashboard.company_info.cr_number')} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contractorNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('dashboard.company_info.contractor_number')}</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder={t('dashboard.company_info.contractor_number')} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">
                  {t('dashboard.company_profile.cancel_button')}
                </Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                {t('dashboard.company_profile.save_button')}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
