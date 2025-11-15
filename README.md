# GT Time - Minimalist 24-Hour Clock

A beautiful, minimalist Next.js application that displays a real-time 24-hour clock with a fixed timezone (UTC+5), inspired by Fast.com's clean design.

## ✨ Features

- **Fixed Timezone Display**: Always shows time in UTC+5 (Asia/Tashkent), regardless of user's device timezone
- **24-Hour Format**: Clean, unambiguous time display
- **Real-Time Updates**: Clock updates every second
- **Minimalist Design**: Fast.com-inspired black background with large, centered time display
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Lightweight & Fast**: Built with performance in mind
- **No External Dependencies**: Only uses Day.js for timezone handling

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Time/Timezone**: Day.js with timezone plugin
- **Runtime**: React 18+ with client-side rendering

## 📁 Project Structure

```
gt-time/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page that renders Clock
│   └── globals.css         # Global styles
├── components/
│   └── Clock.tsx           # Main clock component with UI
├── hooks/
│   └── useFixedTimezoneClock.ts  # Custom hook for real-time clock
├── lib/
│   └── timezone.ts         # Timezone utilities and Day.js config
└── ...config files
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Change the Timezone

Edit `lib/timezone.ts` and update the `DEFAULT_TIMEZONE` constant:

```typescript
export const DEFAULT_TIMEZONE = 'America/New_York'; // UTC-5
// or
export const DEFAULT_TIMEZONE = 'Europe/London';    // UTC+0
// or
export const DEFAULT_TIMEZONE = 'Asia/Tokyo';       // UTC+9
```

### Pass Timezone as Prop

You can also pass a timezone directly to the Clock component:

```tsx
<Clock timezone="Europe/Paris" />
```

### Customize Styling

The UI uses Tailwind CSS. Edit `components/Clock.tsx` to customize:

- Font sizes: Change `text-7xl`, `text-9xl`, etc.
- Colors: Update `text-white`, `text-gray-400`, `bg-black`
- Spacing: Adjust `mb-6`, `mt-8`, padding values

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: Large, readable time (text-7xl)
- **Tablet**: Larger time display (text-8xl to text-9xl)
- **Desktop**: Extra large display (up to text-[12rem])

## 🔧 Build for Production

```bash
npm run build
npm start
```

## 🧪 Development Tools

- **Linting**: `npm run lint`
- **Type Checking**: Built-in with TypeScript

## 📝 Key Implementation Details

### Fixed Timezone Logic

The application uses Day.js with the timezone plugin to ensure the displayed time is always calculated in the specified timezone:

```typescript
import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(timezone);

// Always returns time in UTC+5, regardless of user's location
const time = dayjs().tz('Asia/Tashkent');
```

### Real-Time Updates

The `useFixedTimezoneClock` hook uses `setInterval` to update the time every second:

```typescript
useEffect(() => {
  const intervalId = setInterval(() => {
    setCurrentTime(getCurrentTimeInTimezone(timezone));
  }, 1000);

  return () => clearInterval(intervalId);
}, [timezone]);
```

## 🎯 Design Philosophy

- **Minimalism**: Clean, distraction-free interface
- **Performance**: Lightweight, fast page loads
- **Accessibility**: High contrast, large readable text
- **Reliability**: Fixed timezone ensures consistency

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Inspired by [Fast.com](https://fast.com)'s minimalist design
- Built with [Next.js](https://nextjs.org)
- Timezone handling by [Day.js](https://day.js.org)

---

Built with ❤️ using Next.js and Tailwind CSS

