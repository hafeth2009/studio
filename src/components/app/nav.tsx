'use client';

import {
  Archive,
  Bell,
  Building,
  CalendarDays,
  Car,
  ChevronDown,
  FileText,
  GitFork,
  LayoutDashboard,
  Settings,
  Users,
  Warehouse,
  Wrench,
} from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarMenuSub, SidebarMenuSubButton } from '../ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useLocale } from '@/hooks/use-locale';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { href: '/', labelKey: 'main_screen', icon: LayoutDashboard },
  {
    labelKey: 'employee_affairs',
    icon: Users,
    subItems: [{ href: '/employees', labelKey: 'employees' }],
  },
  {
    labelKey: 'measurements_contracts',
    icon: FileText,
    subItems: [{ href: '/projects', labelKey: 'projects' }],
  },
  { labelKey: 'emergency_failures', icon: Wrench },
  {
    labelKey: 'inventory',
    icon: Warehouse,
    subItems: [{ href: '/inventory', labelKey: 'inventory' }],
  },
  { labelKey: 'daily_program', icon: CalendarDays },
  { labelKey: 'alerts_news', icon: Bell },
  { labelKey: 'covenants_properties', icon: Archive },
  { labelKey: 'company_vehicles', icon: Car },
  { labelKey: 'company_branches', icon: Building },
  {
    labelKey: 'settings',
    icon: Settings,
    subItems: [{ href: '/settings', labelKey: 'settings' }],
  },
];

export function Nav() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <SidebarMenu>
      {navItems.map((item) =>
        item.subItems ? (
          <Collapsible asChild key={item.labelKey}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="flex w-full justify-between"
                  isActive={item.subItems.some((sub) => pathname.startsWith(sub.href))}
                >
                  <div className="flex items-center gap-2">
                    <item.icon />
                    <span>{t(`nav.${item.labelKey}`)}</span>
                  </div>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:-rotate-180" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.subItems.map((subItem) => (
                    <SidebarMenuItem key={subItem.labelKey}>
                       <Link href={subItem.href} legacyBehavior passHref>
                          <SidebarMenuSubButton
                            isActive={pathname.startsWith(subItem.href)}
                          >
                           {t(`nav.${subItem.labelKey}`)}
                          </SidebarMenuSubButton>
                        </Link>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ) : (
          <SidebarMenuItem key={item.labelKey}>
            <SidebarMenuButton
              asChild
              isActive={item.href === '/' ? pathname === '/' : pathname.startsWith(item.href!)}
            >
              <Link href={item.href || '#'}>
                <item.icon />
                <span>{t(`nav.${item.labelKey}`)}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      )}
    </SidebarMenu>
  );
}
