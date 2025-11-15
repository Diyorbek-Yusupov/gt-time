'use client';

import { useFixedTimezoneClock } from '@/hooks/useFixedTimezoneClock';
import { DEFAULT_TIMEZONE } from '@/lib/timezone';

interface ClockProps {
  timezone?: string;
}

export default function Clock({ timezone = DEFAULT_TIMEZONE }: ClockProps) {
  const { timeString, dateString } = useFixedTimezoneClock(timezone);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-4">
      <main className="text-center">
        {/* Large time display */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold tracking-tight leading-none tabular-nums">
            {timeString}
          </h1>
        </div>

        {/* Subtle date display */}
        <div className="text-gray-400">
          <p className="text-lg sm:text-xl md:text-2xl font-light tracking-wide">
            {dateString}
          </p>
        </div>

        {/* Timezone indicator */}
        <div className="mt-8 text-gray-500">
          <p className="text-sm sm:text-base font-light">
            {timezone === 'Asia/Tashkent' ? 'UTC+5' : timezone}
          </p>
        </div>
      </main>
    </div>
  );
}
