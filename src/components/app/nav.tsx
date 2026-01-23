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

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/hse', label: 'HSE', icon: HardHat },
  { href: '/quality', label: 'Quality', icon: BadgeCheck },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.label}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              }
              tooltip={item.label}
            >
              <item.icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
