'use client';

import { Signal, Pencil, Users, Cog } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useLocale } from '@/hooks/use-locale';

export function SidebarShortcuts() {
    const { t } = useLocale();

  const shortcuts = [
    { href: '/', icon: Signal, labelKey: 'dashboard.main_screen_title', className: "bg-green-500 hover:bg-green-600" },
    { href: '/projects/add', icon: Pencil, labelKey: 'projects_page.add_button', className: "bg-blue-500 hover:bg-blue-600" },
    { href: '/employees', icon: Users, labelKey: 'nav.employees', className: "bg-orange-500 hover:bg-orange-600" },
    { href: '/settings', icon: Cog, labelKey: 'nav.settings', className: "bg-red-500 hover:bg-red-600" },
  ];

  return (
    <div
      data-sidebar="shortcuts"
      className="flex items-center justify-center gap-2 bg-sidebar-accent/50 p-2 group-data-[collapsible=icon]:hidden"
    >
      {shortcuts.map((item, index) => (
        <Tooltip key={item.labelKey}>
          <TooltipTrigger asChild>
            <Button asChild size="icon" className={`size-9 text-white ${item.className}`}>
              <Link href={item.href}>
                <item.icon className="size-4" />
                <span className="sr-only">{t(item.labelKey as any)}</span>
              </Link>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>{t(item.labelKey as any)}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
