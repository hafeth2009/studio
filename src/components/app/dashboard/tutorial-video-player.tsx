'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlayCircle, Minimize2 } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import { cn } from '@/lib/utils';

export function TutorialVideoPlayer() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { t, dir } = useLocale();

  if (!isExpanded) {
    return (
      <div className={cn("fixed bottom-4 z-50", dir === 'rtl' ? 'left-4' : 'right-4')}>
        <Button size="icon" onClick={() => setIsExpanded(true)} className="rounded-full h-14 w-14 shadow-lg">
          <PlayCircle className="h-8 w-8" />
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("fixed bottom-4 z-50 w-full max-w-sm", dir === 'rtl' ? 'left-4' : 'right-4')}>
      <Card className="shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between p-3">
          <CardTitle className="text-base font-headline">
            {t('dashboard.tutorial.title')}
          </CardTitle>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsExpanded(false)}>
            <Minimize2 className="h-4 w-4" />
            <span className="sr-only">{t('dashboard.tutorial.minimize')}</span>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <video
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            controls
            autoPlay
            muted
            loop
            className="w-full rounded-b-lg"
          />
        </CardContent>
      </Card>
    </div>
  );
}
