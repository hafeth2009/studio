'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useAuth, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';
import { LoaderCircle, Leaf, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const SignupFormSchema = (t: (key: string) => string) =>
  z
    .object({
      nameAr: z.string().min(1, { message: t('auth.validation_required') }),
      nameEn: z.string().min(1, { message: t('auth.validation_required') }),
      employeeNumber: z.string().optional(),
      dateOfBirth: z.string().optional(),
      email: z.string().email({ message: t('auth.validation_email') }),
      password: z
        .string()
        .min(6, { message: t('auth.validation_password_length') }),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('auth.passwords_dont_match'),
      path: ['confirmPassword'],
    });

type SignupFormData = z.infer<ReturnType<typeof SignupFormSchema>>;

export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const { t, dir } = useLocale();
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [brandName, setBrandName] = useState<string>('ERP'); // Default

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      try {
        const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
        const db = getFirestore(app);
        const profileDocRef = doc(db, 'companyProfile', 'main');
        const docSnap = await getDoc(profileDocRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.logoUrl) setLogoUrl(data.logoUrl);
          if (data.brandName) setBrandName(data.brandName);
        }
      } catch (error) {
        console.error("Error fetching company profile:", error);
      }
    };
    fetchCompanyProfile();
  }, []);

  const form = useForm<SignupFormData>({
    resolver: zodResolver(SignupFormSchema(t as (key: any) => string)),
    defaultValues: {
      nameAr: '',
      nameEn: '',
      employeeNumber: '',
      dateOfBirth: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { isSubmitting } = form.formState;

  const handleSignup = async (values: SignupFormData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      const user = userCredential.user;

      const employeeDocRef = doc(firestore, 'employees', user.uid);
      await setDocumentNonBlocking(employeeDocRef, {
        nameAr: values.nameAr,
        nameEn: values.nameEn,
        employeeNumber: values.employeeNumber,
        dateOfBirth: values.dateOfBirth,
        email: user.email,
        status: 'Active',
        branch: '',
        department: '',
        jobTitle: '',
        team: '',
        identityNumber: '',
        nationality: '',
      });

      toast({
        title: t('auth.signup_success_title'),
        description: t('auth.signup_success_description'),
      });
      // User is automatically logged in. AppLayout will handle redirect.
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('auth.signup_failed_title'),
        description: error.message,
      });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-900 p-4 text-slate-50">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="flex items-center gap-3 text-4xl font-bold md:text-5xl">
          {logoUrl ? (
            <Image src={logoUrl} alt={brandName} width={48} height={48} className="h-10 w-10 object-contain md:h-12 md:w-12" />
          ) : (
            <Leaf className="h-10 w-10 text-green-400 md:h-12 md:w-12" />
          )}
          <h1>{brandName}</h1>
        </div>
        <p className="mt-2 text-xl text-blue-400">{brandName}</p>
      </div>

      <Card className="w-full max-w-lg border-slate-700 bg-slate-100 text-slate-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-50">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-center text-xl font-semibold text-green-400">
            <UserPlus />
            {t('auth.signup_title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSignup)}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nameAr"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.name_ar_label')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder=""
                          className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="nameEn"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.name_en_label')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder=""
                          className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="employeeNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.employee_number_label')}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder=""
                          className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.dob_label')}</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('auth.email_label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder=""
                        className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('auth.password_label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder=""
                        className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('auth.confirm_password_label')}</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder=""
                        className="border-slate-300 bg-white text-slate-900 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white hover:bg-blue-700"
              >
                {isSubmitting && (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                )}
                {t('auth.signup_cta')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <p className="mt-8 text-center text-sm text-slate-400">
        {t('auth.already_have_account')}{' '}
        <Link
          href="/login"
          className="font-semibold text-blue-400 underline-offset-4 hover:underline"
        >
          {t('auth.login_link')}
        </Link>
      </p>
    </main>
  );
}
