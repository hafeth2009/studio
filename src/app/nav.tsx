'use client';

import {
  Activity,
  Bell,
  Building,
  CalendarDays,
  Car,
  ChevronDown,
  GanttChartSquare,
  LayoutDashboard,
  Zap,
  Settings,
  Shield,
  Users,
  Warehouse,
  Package,
  Search,
  Lightbulb,
  BookUser,
  Calendar,
  Globe,
  Info,
  Award,
  BookCopy,
  FileText,
  Lock,
  Briefcase,
  Users2,
  Building2,
  Star,
  CalendarCheck,
  AreaChart,
  FileStack,
  ListChecks,
  FilePlus,
  FileClock,
  Calculator,
  ArrowRightLeft,
  Undo2,
  Reply,
  Truck,
  Trash2 as ScrapIcon,
  ClipboardList,
  Landmark,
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
import { Input } from '@/components/ui/input';

const navItems = [
  { href: '/', labelKey: 'main_screen', icon: LayoutDashboard },
  {
    labelKey: 'employee_affairs',
    icon: Users,
    subItems: [
      { href: '/employees', labelKey: 'employees', icon: Users },
      { href: '/employees/active', labelKey: 'active_employees', icon: Activity },
      { href: '/attendance', labelKey: 'attendance_absence', icon: CalendarCheck },
      { href: '/evaluations', labelKey: 'evaluations', icon: Star },
      { href: '/departments', labelKey: 'company_departments', icon: Building2 },
      { href: '/teams', labelKey: 'teams', icon: Users2 },
      { href: '/job-titles', labelKey: 'job_titles', icon: Briefcase },
    ],
  },
  {
    labelKey: 'measurements_contracts',
    icon: GanttChartSquare,
    subItems: [
      { href: '/projects', labelKey: 'measurements', icon: GanttChartSquare },
      { href: '/material-distribution-plan', labelKey: 'material_distribution_plan', icon: FileStack },
      { href: '/reports', labelKey: 'reports', icon: AreaChart },
      { href: '/unified-contract', labelKey: 'unified_contract', icon: BookCopy },
    ],
  },
  {
    labelKey: 'extracts',
    icon: Lightbulb,
    subItems: [
        { href: '/extracts', labelKey: 'extracts_list', icon: ListChecks },
        { href: '/extracts/add', labelKey: 'extracts_add', icon: FilePlus },
        { href: '/extracts/under-procedure', labelKey: 'extracts_under_procedure', icon: FileClock},
    ]
  },
  {
    labelKey: 'emergency_failures',
    icon: Zap,
    subItems: [
      { href: '/emergency-failures', labelKey: 'emergency_failures_main', icon: Zap },
      { href: '/emergency-failures/programs', labelKey: 'emergency_failures_programs', icon: CalendarDays },
      { href: '/emergency-failures/extracts', labelKey: 'emergency_failures_extracts', icon: Calculator },
      { href: '/emergency-failures/reports', labelKey: 'emergency_failures_reports', icon: AreaChart },
    ],
  },
  {
    labelKey: 'inventory',
    icon: Warehouse,
    subItems: [
        { href: '/inventory', labelKey: 'inventory_dashboard', icon: LayoutDashboard },
        { href: '/stock-movements', labelKey: 'stock_movements', icon: ArrowRightLeft },
        { href: '/inventory/issue-item', labelKey: 'issue_item', icon: Package },
        { href: '/inventory/return-to-warehouse', labelKey: 'return_to_warehouse', icon: Undo2 },
        { href: '/inventory/company-returns', labelKey: 'company_returns', icon: Reply },
        { href: '/inventory/material-transfer', labelKey: 'material_transfer', icon: Truck },
        { href: '/inventory/scrap', labelKey: 'scrap', icon: ScrapIcon },
        { href: '/inventory/measurements-not-received', labelKey: 'measurements_not_received', icon: FileStack },
        { href: '/inventory/warehouse-balance', labelKey: 'warehouse_balance', icon: Warehouse },
        { href: '/inventory/stocktaking', labelKey: 'stocktaking', icon: ClipboardList },
    ],
  },
   {
    labelKey: 'daily_program',
    icon: CalendarDays,
    subItems: [
        { href: '/daily-program/programs', labelKey: 'daily_program_programs', icon: CalendarDays},
        { href: '/daily-program/setup', labelKey: 'daily_program_setup', icon: Settings},
        { href: '/daily-program/reports', labelKey: 'daily_program_reports', icon: AreaChart},
    ]
  },
  { href: '/hse', labelKey: 'hse', icon: Shield },
  { href: '/quality', labelKey: 'quality', icon: Award },
  { href: '/alerts', labelKey: 'alerts_news', icon: Bell },
  { href: '/clients', labelKey: 'clients', icon: BookUser },
  { href: '/agenda', labelKey: 'agenda', icon: Calendar },
  { href: '/covenants', labelKey: 'covenants_properties', icon: Package },
  { href: '/company-vehicles', labelKey: 'company_vehicles', icon: Car },
  { href: '/important-links', labelKey: 'important_links', icon: Globe },
  { href: '/company-branches', labelKey: 'company_branches', icon: Building },
  { href: '/company-information', labelKey: 'company_information', icon: Info },
  {
    labelKey: 'settings',
    icon: Settings,
    subItems: [
      { href: '/settings', labelKey: 'settings', icon: Settings },
      { href: '/settings/publications', labelKey: 'publications', icon: FileText },
      { href: '/settings/nationalities', labelKey: 'nationalities', icon: Globe },
      { href: '/settings/cities', labelKey: 'cities', icon: Building },
      { href: '/settings/banks', labelKey: 'banks', icon: Landmark },
      { href: '/settings/leaves', labelKey: 'leaves', icon: Calendar },
    ],
  },
];

export function Nav() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <>
      <div className="px-2 pb-2 group-data-[collapsible=icon]:hidden">
        <form action="/projects" method="GET">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground rtl:right-2.5 rtl:left-auto" />
            <Input
              type="search"
              name="keyword"
              placeholder={t('dashboard.search_placeholder')}
              className="w-full ps-8"
            />
          </div>
        </form>
      </div>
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
                              {subItem.icon && <subItem.icon />}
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
      </SidebarMenu>
    </>
  );
}
