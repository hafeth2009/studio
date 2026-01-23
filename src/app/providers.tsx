'use client';

import { ThemeProvider } from 'next-themes';
import { FirebaseClientProvider } from '@/firebase';
import { LocaleProvider } from '@/hooks/use-locale';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <LocaleProvider>{children}</LocaleProvider>
      </ThemeProvider>
    </FirebaseClientProvider>
  );
}
