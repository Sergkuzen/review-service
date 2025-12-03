import {useState, useEffect, useMemo} from 'react';
import {breakpoints} from "@/shared/constants/sizes";
import {SizeVariant} from "@/shared/types/design";

export function useBreakpoint(except?: SizeVariant[]) {
  const [current, setCurrent] = useState<string | null>(null);
  const correctBreakPoints = useMemo(() => {
    if (!except || except.length === 0) return breakpoints;
    const filtered: Record<string, number> = {};
    for (const [key, value] of Object.entries(breakpoints)) {
      if (!except.includes(key as SizeVariant)) {
        filtered[key] = value;
      }
    }
    return filtered;
  }, [except]);

  useEffect(() => {
    const calcBreakpoint = () => {
      const width = window.innerWidth;
      let active: string | null = null;

      for (const [key, value] of Object.entries(correctBreakPoints)) {
        if (width >= value) active = key;
      }

      setCurrent(active);
    };

    calcBreakpoint();

    window.addEventListener('resize', calcBreakpoint);
    return () => window.removeEventListener('resize', calcBreakpoint);
  }, []);

  return current;
}