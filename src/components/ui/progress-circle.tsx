'use client';

import { cn } from '@/lib/utils';

interface ProgressCircleProps {
  percentage: number;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export function ProgressCircle({
  percentage,
  className,
  size = 50,
  strokeWidth = 5,
}: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const getStrokeColor = () => {
    if (percentage === 0) return 'hsl(var(--muted-foreground))';
    if (percentage < 100) return 'hsl(var(--destructive))';
    return 'hsl(var(--chart-2))';
  };
  
  const getTextColor = () => {
    if (percentage < 100 && percentage > 0) return 'hsl(var(--destructive))';
    if (percentage === 100) return 'hsl(var(--chart-2))';
    return 'hsl(var(--foreground))'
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
        {percentage === 0 && percentage < 100 && percentage > 0 ? '' : `${percentage}%` }
        {percentage < 100 && percentage > 0 && 
            <div className='text-center'>
                <p className='text-xs'>A PHP</p>
                <p className='-mt-1 text-xs'>Error</p>
            </div>
        }
      </span>
    </div>
  );
}
