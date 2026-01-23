'use client';

import {
  BadgeCheck,
  FolderKanban,
  HardHat,
  LayoutDashboard,
  Settings,
  Users,
  Warehouse,
} from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '../ui/sidebar';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useLocale } from '@/hooks/use-locale';

const navItems = [
  { href: '/', labelKey: 'dashboard', icon: LayoutDashboard },
  { href: '/employees', labelKey: 'employees', icon: Users },
  { href: '/projects', labelKey: 'projects', icon: FolderKanban },
  { href: '/inventory', labelKey: 'inventory', icon: Warehouse },
  { href: '/hse', labelKey: 'hse', icon: HardHat },
  { href: '/quality', labelKey: 'quality', icon: BadgeCheck },
  { href: '/settings', labelKey: 'settings', icon: Settings },
];

export function Nav() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.labelKey}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              }
              tooltip={t(`nav.${item.labelKey}`)}
            >
              <item.icon />
              <span>{t(`nav.${item.labelKey}`)}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
