'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import {
  useAuth,
  useFirestore,
  setDocumentNonBlocking,
} from '@/firebase';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';
import {
  LoaderCircle,
  Briefcase,
  User,
  Hash,
  Cake,
  Mail,
  Lock,
  CheckCircle,
} from 'lucide-react';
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';


const SignupFormSchema = (t: (key: any) => string) => z.object({
    nameAr: z.string().min(1, { message: t('auth.validation_required') }),
    nameEn: z.string().min(1, { message: t('auth.validation_required') }),
    employeeNumber: z.string().optional(),
    dateOfBirth: z.string().optional(),
    email: z.string().email({ message: t('auth.validation_email') }),
    password: z.string().min(6, { message: t('auth.validation_password_length') }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: t('auth.passwords_dont_match'),
    path: ['confirmPassword'],
  });

type SignupFormData = z.infer<ReturnType<typeof SignupFormSchema>>;

export default function SignupPage() {
  const [isVerificationSent, setIsVerificationSent] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const { t, locale } = useLocale();

  const form = useForm<SignupFormData>({
    resolver: zodResolver(SignupFormSchema(t)),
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

      // Create employee document in Firestore
      const employeeDocRef = doc(firestore, 'employees', user.uid);
      await setDocumentNonBlocking(employeeDocRef, {
        nameAr: values.nameAr,
        nameEn: values.nameEn,
        employeeNumber: values.employeeNumber,
        dateOfBirth: values.dateOfBirth,
        email: user.email,
        status: 'Active', // Default value
        // These are required by the schema, so we provide default empty values
        branch: '',
        department: '',
        jobTitle: '',
        team: '',
        identityNumber: '',
        nationality: '',
      });

      await sendEmailVerification(user);

      setIsVerificationSent(true);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Signup Failed',
        description: error.message,
      });
    }
  };

  return (
    <div className="container relative grid min-h-screen flex-col items-center justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div
        className={cn(
          'relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex',
          locale === 'ar' && 'lg:order-2'
        )}
      >
        <div className="absolute inset-0 bg-primary" />
        <div className="relative z-20 flex items-center gap-2 font-headline text-2xl font-semibold">
          <div className="flex size-10 items-center justify-center rounded-lg border-2 border-primary-foreground bg-primary text-primary-foreground">
            <Briefcase className="size-6" />
          </div>
          ERB
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">&ldquo;{t('auth.slogan')}&rdquo;</p>
          </blockquote>
        </div>
      </div>
      <div className={cn('lg:p-8', locale === 'ar' && 'lg:order-1')}>
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[450px]">
          {isVerificationSent ? (
            <Card>
                <CardHeader className="items-center text-center">
                    <CheckCircle className="size-16 text-green-500" />
                    <CardTitle className="text-2xl">{t('auth.signup_success_title')}</CardTitle>
                    <CardDescription>{t('auth.signup_success_description')}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/login">{t('auth.login_cta')}</Link>
                    </Button>
                </CardContent>
            </Card>
          ) : (
            <>
              <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {t('auth.signup_title')}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {t('auth.signup_description')}
                </p>
              </div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSignup)} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField control={form.control} name="nameAr" render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('auth.name_ar_label')}</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                     <FormField control={form.control} name="nameEn" render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('auth.name_en_label')}</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField control={form.control} name="employeeNumber" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('auth.employee_number_label')}</FormLabel>
                            <FormControl><Input {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                        )} />
                    <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t('auth.dob_label')}</FormLabel>
                            <FormControl><Input type="date" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.email_label')}</FormLabel>
                      <FormControl><Input type="email" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="password" render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.password_label')}</FormLabel>
                      <FormControl><Input type="password" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t('auth.confirm_password_label')}</FormLabel>
                      <FormControl><Input type="password" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <Button disabled={isSubmitting} className="w-full">
                    {isSubmitting && (
                      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {t('auth.signup_cta')}
                  </Button>
                </form>
              </Form>

              <p className="px-8 text-center text-sm text-muted-foreground">
                {t('auth.already_have_account')}{' '}
                <Link
                  href="/login"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {t('auth.login_link')}
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
