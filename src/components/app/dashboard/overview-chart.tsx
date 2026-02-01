'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { useLocale } from '@/hooks/use-locale';

const monthlyOverviewData = [
  { month: 'Jan', incidents: 1, reports: 5 },
  { month: 'Feb', incidents: 2, reports: 7 },
  { month: 'Mar', incidents: 1, reports: 6 },
  { month: 'Apr', incidents: 3, reports: 8 },
  { month: 'May', incidents: 2, reports: 7 },
  { month: 'Jun', incidents: 1, reports: 5 },
  { month: 'Jul', incidents: 4, reports: 9 },
  { month: 'Aug', incidents: 2, reports: 6 },
  { month: 'Sep', incidents: 3, reports: 8 },
  { month: 'Oct', incidents: 1, reports: 5 },
  { month: 'Nov', incidents: 2, reports: 7 },
  { month: 'Dec', incidents: 3, reports: 9 },
];

export function OverviewChart() {
  const { t } = useLocale();
  const chartConfig = {
    incidents: {
      label: t('dashboard.overview.incidents'),
      color: 'hsl(var(--chart-1))',
    },
    reports: {
      label: t('dashboard.overview.reports'),
      color: 'hsl(var(--chart-2))',
    },
  } satisfies ChartConfig;
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={monthlyOverviewData}>
          <XAxis
            dataKey="month"
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="incidents"
            fill="var(--color-incidents)"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="reports"
            fill="var(--color-reports)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
