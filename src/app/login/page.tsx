'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';
import { LoaderCircle, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const { toast } = useToast();
  const { t, locale } = useLocale();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (!userCredential.user.emailVerified) {
        await signOut(auth); // Sign out the user
        toast({
          variant: 'destructive',
          title: t('auth.login_error_unverified_title'),
          description: t('auth.login_error_unverified_description'),
        });
      }
      // If verified, the AppLayout will handle the redirect.
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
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
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              {t('auth.login_title')}
            </h1>
            <p className="text-sm text-muted-foreground">
              {t('auth.login_description')}
            </p>
          </div>
          <div className="grid gap-6">
            <form onSubmit={handleLogin}>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">{t('auth.email_label')}</Label>
                  <Input
                    id="email"
                    placeholder="name@example.com"
                    type="email"
                    autoCapitalize="none"
                    autoComplete="email"
                    autoCorrect="off"
                    disabled={isLoading}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">{t('auth.password_label')}</Label>
                  <Input
                    id="password"
                    type="password"
                    disabled={isLoading}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button disabled={isLoading} className="w-full">
                  {isLoading && (
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {t('auth.login_cta')}
                </Button>
              </div>
            </form>
          </div>
          <p className="px-8 text-center text-sm text-muted-foreground">
            {t('auth.no_account')}{' '}
            <Link
              href="/signup"
              className="underline underline-offset-4 hover:text-primary"
            >
              {t('auth.signup_link')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
