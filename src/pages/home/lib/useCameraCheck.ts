import {useEffect, useState} from "react";

export function useCameraCheck() {
  const [hasCamera, setHasCamera] = useState<boolean | null>(null);

  useEffect(() => {
    const checkCamera = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cameras = devices.filter((d) => d.kind === "videoinput");
        setHasCamera(cameras.length > 0);
      } catch {
        setHasCamera(false);
      }
    };
    checkCamera();
  }, []);

  return hasCamera;
}