'use client';

import { cn } from '@/lib/utils';

interface ProgressCircleProps {
  percentage: number;
  className?: string;
  size?: number;
  strokeWidth?: number;
  variant?: 'completion' | 'materials';
}

export function ProgressCircle({
  percentage,
  className,
  size = 50,
  strokeWidth = 5,
  variant = 'completion',
}: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const getStrokeColor = () => {
    if (percentage === 0) return 'hsl(var(--muted-foreground))';
    if (variant === 'completion') {
        return 'hsl(var(--chart-2))'; // green
    }
    return 'hsl(var(--chart-1))'; // blue
  };
  
  const getTextColor = () => {
    if (percentage === 0) return 'hsl(var(--muted-foreground))';
    return getStrokeColor();
  }

  return (
    <div className={cn('relative flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--border))"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {percentage > 0 && <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getStrokeColor()}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />}
      </svg>
      <span className="absolute text-xs font-semibold" style={{ color: getTextColor() }}>
        {`${percentage}%`}
      </span>
    </div>
  );
}
