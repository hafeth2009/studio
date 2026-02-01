'use client';

import {
  Archive,
  Bell,
  Building,
  CalendarDays,
  Car,
  ChevronDown,
  ClipboardCheck,
  GanttChartSquare,
  LayoutDashboard,
  Zap,
  Settings,
  Shield,
  ShieldCheck,
  Users,
  Warehouse,
  Package,
  ShoppingCart,
  Tag,
} from 'lucide-react';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from '../components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../components/ui/collapsible';
import { useAdmin } from '@/hooks/use-admin';

const navItems = [
  { href: '/', labelKey: 'main_screen', icon: LayoutDashboard },
  {
    labelKey: 'employee_affairs',
    icon: Users,
    subItems: [
      { href: '/employees', labelKey: 'employees' },
      { href: '/attendance', labelKey: 'attendance_absence' },
      { href: '#', labelKey: 'company_departments' },
      { href: '/teams', labelKey: 'teams' },
      { href: '/job-titles', labelKey: 'job_titles' },
    ],
  },
  {
    labelKey: 'measurements_contracts',
    icon: GanttChartSquare,
    subItems: [
      { href: '/projects', labelKey: 'measurements' },
      { href: '/material-distribution-plan', labelKey: 'material_distribution_plan' },
      { href: '#', labelKey: 'unified_contract' },
    ],
  },
  {
    labelKey: 'emergency_failures',
    icon: Zap,
    subItems: [
      { href: '/emergency-failures', labelKey: 'emergency_failures_main' },
      { href: '#', labelKey: 'emergency_failures_programs' },
    ],
  },
  { href: '/hse', labelKey: 'hse', icon: Shield },
  { href: '/quality', labelKey: 'quality', icon: ClipboardCheck },
  {
    labelKey: 'inventory',
    icon: Warehouse,
    subItems: [
        { href: '/inventory', labelKey: 'inventory_dashboard' },
        { href: '/stock-movements', labelKey: 'stock_movements' },
        { href: '/inventory/issue-item', labelKey: 'issue_item' },
        { href: '/inventory/return-to-warehouse', labelKey: 'return_to_warehouse' },
        { href: '/inventory/company-returns', labelKey: 'company_returns' },
        { href: '/inventory/material-transfer', labelKey: 'material_transfer' },
        { href: '/inventory/scrap', labelKey: 'scrap' },
        { href: '/inventory/measurements-not-received', labelKey: 'measurements_not_received' },
        { href: '/inventory/warehouse-balance', labelKey: 'warehouse_balance' },
        { href: '/inventory/stocktaking', labelKey: 'stocktaking' },
    ],
  },
  { href: '#', labelKey: 'daily_program', icon: CalendarDays },
  { href: '/alerts', labelKey: 'alerts_news', icon: Bell },
  { href: '/covenants', labelKey: 'covenants_properties', icon: Package },
  { href: '/company-vehicles', labelKey: 'company_vehicles', icon: Car },
  { href: '/company-branches', labelKey: 'company_branches', icon: Building },
  {
    labelKey: 'settings',
    icon: Settings,
    subItems: [{ href: '/settings', labelKey: 'settings' }],
  },
];

export function Nav() {
  const pathname = usePathname();
  const { t } = useLocale();
  const { isAdmin, isAdminLoading } = useAdmin();

  return (
    <SidebarMenu>
      {navItems.map((item) => {
        const isCollapsibleActive = !!item.subItems?.some(
          (sub) => sub.href !== '#' && pathname.startsWith(sub.href)
        );
        const isLinkActive =
          item.href !== '#' &&
          (item.href === '/'
            ? pathname === '/'
            : pathname.startsWith(item.href!));
        
        const isActive = item.subItems ? isCollapsibleActive : isLinkActive;

        return item.subItems ? (
          <Collapsible
            asChild
            key={item.labelKey}
            defaultOpen={isCollapsibleActive}
          >
            <SidebarMenuItem isActive={isActive}>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="flex w-full justify-between"
                  isActive={isActive}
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
                  {item.subItems.map((subItem) => {
                    const isSubItemActive =
                      subItem.href !== '#' && pathname.startsWith(subItem.href);
                    return (
                      <SidebarMenuItem
                        key={subItem.labelKey}
                        isActive={isSubItemActive}
                      >
                        <SidebarMenuSubButton
                          asChild
                          isActive={isSubItemActive}
                        >
                          <Link href={subItem.href}>
                            {t(`nav.${subItem.labelKey}`)}
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ) : (
          <SidebarMenuItem key={item.labelKey} isActive={isActive}>
            <SidebarMenuButton asChild isActive={isActive}>
              <Link href={item.href || '#'}>
                <item.icon />
                <span>{t(`nav.${item.labelKey}`)}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
      {!isAdminLoading && isAdmin && (
        <SidebarMenuItem isActive={pathname.startsWith('/admin')}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith('/admin')}
          >
            <Link href="/admin">
              <ShieldCheck />
              <span>{t('nav.admin')}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      )}
    </SidebarMenu>
  );
}
