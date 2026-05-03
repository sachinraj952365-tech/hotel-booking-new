"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const [isDay, setIsDay] = React.useState(true);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    
    // Check current hour
    const checkTime = () => {
      const hour = new Date().getHours();
      const isDaytime = hour >= 6 && hour < 18;
      setIsDay(isDaytime);
      
      // Automatically enforce theme based on time
      setTheme(isDaytime ? "light" : "dark");
    };

    checkTime();

    // Optionally update it every minute if user stays on the page
    const interval = setInterval(checkTime, 60000);
    return () => clearInterval(interval);
  }, [setTheme]);

  if (!mounted) {
    return <div className="w-8 h-8" />; // Placeholder to avoid layout shift
  }

  return (
    <div className="p-2 flex items-center justify-center pointer-events-none" aria-label="Time indicator">
      {isDay ? (
        <Sun className="h-5 w-5 text-color-gold transition-all duration-1000" />
      ) : (
        <Moon className="h-5 w-5 text-color-charcoal-900 dark:text-color-gold transition-all duration-1000" />
      )}
    </div>
  );
}
