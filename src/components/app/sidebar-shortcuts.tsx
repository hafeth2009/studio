'use client';

import { Signal, FilePen, Users, Cog } from 'lucide-react';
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
    { href: '/', icon: Signal, labelKey: 'dashboard.main_screen_title' },
    { href: '/projects/add', icon: FilePen, labelKey: 'projects_page.add_button' },
    { href: '/employees', icon: Users, labelKey: 'nav.employees' },
    { href: '/settings', icon: Cog, labelKey: 'nav.settings' },
  ];

  const colors = ['bg-green-600', 'bg-blue-500', 'bg-orange-500', 'bg-red-600'];
  const hoverColors = ['hover:bg-green-700', 'hover:bg-blue-600', 'hover:bg-orange-600', 'hover:bg-red-700'];

  return (
    <div
      data-sidebar="shortcuts"
      className="flex items-center justify-center gap-2 bg-sidebar-accent/50 p-2 group-data-[collapsible=icon]:hidden"
    >
      {shortcuts.map((item, index) => (
        <Tooltip key={item.labelKey}>
          <TooltipTrigger asChild>
            <Button asChild size="icon" className={`size-9 text-white ${colors[index]} ${hoverColors[index]}`}>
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
