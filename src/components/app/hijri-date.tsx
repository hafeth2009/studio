'use client';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ar';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useLocale } from '@/hooks/use-locale';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(advancedFormat);
dayjs.extend(relativeTime);

export function HijriDateDisplay() {
  const { locale } = useLocale();
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const gregorianDate = dayjs(date).locale(locale).format('dddd, DD MMMM YYYY');

  const hijriDateFormatter = new Intl.DateTimeFormat(
    locale === 'ar' ? 'ar-SA-u-ca-islamic' : 'en-US-u-ca-islamic',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'long',
    }
  );
  const hijriDate = hijriDateFormatter.format(date);

  return (
    <div className="hidden text-sm text-muted-foreground md:block">
      <span>{hijriDate}</span>
      <span className="mx-2">::</span>
      <span>{gregorianDate}</span>
    </div>
  );
}
