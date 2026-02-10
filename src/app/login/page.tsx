'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useAuth, initiateEmailSignIn } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';
import {
  LoaderCircle,
  Leaf,
  Coffee,
  User,
  Lock,
  LogIn,
  KeyRound,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { firebaseConfig } from '@/firebase/config';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // On success, the AppLayout auth listener will redirect to '/'
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('auth.login_failed_title'),
        description: error.message,
      });
      setIsLoading(false); // only set loading to false on error
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="flex items-center gap-3 text-4xl font-bold text-foreground md:text-5xl">
          {logoUrl ? (
            <Image src={logoUrl} alt={brandName} width={48} height={48} className="h-10 w-10 object-contain md:h-12 md:w-12" />
          ) : (
            <Leaf className="h-10 w-10 text-primary md:h-12 md:w-12" />
          )}
          <h1>{brandName}</h1>
        </div>
        <p className="mt-2 text-xl text-primary">{brandName}</p>
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-center text-xl font-semibold text-primary">
            <Coffee />
            {t('auth.login_form_title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <div className="relative">
                <User
                  className={cn(
                    'pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground',
                    dir === 'rtl' ? 'right-3' : 'left-3'
                  )}
                />
                <Input
                  id="email"
                  placeholder={t('auth.email_label') as string}
                  type="text"
                  className={cn(
                    'bg-background',
                    dir === 'rtl' ? 'pr-10 text-right' : 'pl-10'
                  )}
                  autoComplete="username"
                  disabled={isLoading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Lock
                  className={cn(
                    'pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground',
                    dir === 'rtl' ? 'right-3' : 'left-3'
                  )}
                />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t('auth.password_label') as string}
                  className={cn(
                    'bg-background',
                    dir === 'rtl' ? 'px-10 text-right' : 'px-10'
                  )}
                  disabled={isLoading}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={cn(
                    'absolute top-1/2 -translate-y-1/2',
                    dir === 'rtl' ? 'left-3' : 'right-3'
                  )}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Eye className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="mx-2 font-normal">
                {t('auth.remember_me')}
              </Label>
            </div>

            <Button
              disabled={isLoading}
              className="w-full bg-primary text-base font-bold text-primary-foreground hover:bg-primary/90"
            >
              {isLoading ? (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <LogIn className={cn('h-5 w-5', dir === 'rtl' ? 'ml-2' : 'mr-2')} />
              )}
              {t('auth.login_cta')}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="mt-4 justify-center bg-muted/50 p-3">
          <Link
            href="#"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary hover:underline"
          >
            <KeyRound className="h-4 w-4" />
            {t('auth.forgot_password')}
          </Link>
        </CardFooter>
      </Card>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        {t('auth.no_account')}{' '}
        <Link
          href="/signup"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t('auth.signup_link')}
        </Link>
      </p>
    </main>
  );
}
