import {useEffect, useState} from "react";

export function useDeviceCheck() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent || navigator.vendor || (window as any).opera;
    const mobile = /android|iphone|ipad|ipod|opera mini|iemobile|mobile/i.test(ua);
    setIsMobile(mobile);
  }, []);

  return isMobile;
}