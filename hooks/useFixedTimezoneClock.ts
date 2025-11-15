'use client';

import { useState, useEffect } from 'react';
import type { Dayjs } from 'dayjs';
import { getCurrentTimeInTimezone, DEFAULT_TIMEZONE } from '@/lib/timezone';

interface ClockState {
  currentTime: Dayjs;
  timeString: string;
  dateString: string;
}

/**
 * Custom hook for a real-time clock in a fixed timezone
 * @param timezone - Timezone string (default: UTC+5 / Asia/Tashkent)
 * @returns Current time, formatted time string, and formatted date string
 */
export const useFixedTimezoneClock = (timezone: string = DEFAULT_TIMEZONE): ClockState => {
  const [currentTime, setCurrentTime] = useState<Dayjs>(() => getCurrentTimeInTimezone(timezone));

  useEffect(() => {
    // Set up interval to update every second
    const intervalId = setInterval(() => {
      setCurrentTime(getCurrentTimeInTimezone(timezone));
    }, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(intervalId);
  }, [timezone]);

  return {
    currentTime,
    timeString: currentTime.format('HH:mm:ss'),
    dateString: currentTime.format('YYYY-MM-DD, dddd'),
  };
};
