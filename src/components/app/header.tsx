'use client';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Home, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { UserNav } from './user-nav';
import { ThemeSwitcher } from './theme-switcher';
import { LangSwitcher } from './lang-switcher';
import { useLocale } from '@/hooks/use-locale';

export function AppHeader() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(Boolean);
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <SidebarTrigger className="sm:hidden" />

      <Breadcrumb className="hidden font-headline md:flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">
                <Home className="size-4" />
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          {pathSegments.map((segment, index) => (
            <React.Fragment key={segment}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {index < pathSegments.length - 1 ? (
                  <BreadcrumbLink asChild>
                    <Link href={`/${pathSegments.slice(0, index + 1).join('/')}`}>
                      <span className="capitalize">{t(`nav.${segment}`)}</span>
                    </Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>
                    <span className="capitalize">{t(`nav.${segment}`)}</span>
                  </BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <div className="relative ms-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:right-2.5 rtl:left-auto" />
        <Input
          type="search"
          placeholder={t('header.search_placeholder')}
          className="w-full rounded-lg bg-background ps-8 md:w-[200px] lg:w-[320px] rtl:pe-8 rtl:ps-2"
        />
      </div>
      <ThemeSwitcher />
      <LangSwitcher />
      <UserNav />
    </header>
  );
}
