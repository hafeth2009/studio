import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type StatsCardProps = {
  title: string;
  value: string;
  change: number;
  icon: ReactNode;
};

export function StatsCard({ title, value, change, icon }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p
          className={cn(
            'text-xs',
            change >= 0 ? 'text-green-600' : 'text-destructive'
          )}
        >
          {change >= 0 ? '+' : ''}
          {change}% from last month
        </p>
      </CardContent>
    </Card>
  );
}
