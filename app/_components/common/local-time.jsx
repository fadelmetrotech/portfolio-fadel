'use client';

import { useEffect, useState } from 'react';

const TIME_ZONE = 'Africa/Algiers';

const formatter = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
  timeZone: TIME_ZONE,
});

/** Algeria is UTC+1 all year (no daylight saving). */
function formatNow() {
  return `${formatter.format(new Date())} GMT+1`;
}

/** Live clock showing the current time in Algeria, updated every second. */
export function LocalTime({ className }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(formatNow());
    const id = setInterval(() => setNow(formatNow()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className={className} suppressHydrationWarning>
      {now ?? '--:-- GMT+1'}
    </time>
  );
}
