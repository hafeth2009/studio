import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { AppProviders } from '@/app/providers';
import { AppLayout } from '@/components/app/app-layout';

export const metadata: Metadata = {
  title: 'CUCM SEC',
  description: 'Contractors Unified Contract Management System – SEC',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppProviders>
      <AppLayout>{children}</AppLayout>
      <Toaster />
    </AppProviders>
  );
}
