import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

// Extend dayjs with plugins
dayjs.extend(utc);
dayjs.extend(timezone);

// Default timezone configuration
export const DEFAULT_TIMEZONE = 'Asia/Tashkent'; // UTC+5

/**
 * Get current time in a specific timezone
 * @param tz - Timezone string (e.g., 'Asia/Tashkent', 'UTC', 'America/New_York')
 * @returns dayjs object in the specified timezone
 */
export const getCurrentTimeInTimezone = (tz: string = DEFAULT_TIMEZONE) => {
  return dayjs().tz(tz);
};

/**
 * Format time in 24-hour format
 * @param date - dayjs object
 * @returns Formatted time string (HH:mm:ss)
 */
export const formatTime24 = (date: dayjs.Dayjs): string => {
  return date.format('HH:mm:ss');
};

/**
 * Format date
 * @param date - dayjs object
 * @returns Formatted date string (YYYY-MM-DD, dddd)
 */
export const formatDate = (date: dayjs.Dayjs): string => {
  return date.format('YYYY-MM-DD, dddd');
};

export default dayjs;
