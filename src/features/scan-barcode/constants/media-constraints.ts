export const MEDIA_CONSTRAINTS: MediaStreamConstraints = {
  video: {
    facingMode: "environment",
    width: { min: 1280, ideal: 1920, max: 3840 },
    height: { min: 720, ideal: 1080, max: 2160 },
    aspectRatio: 4 / 3,
    frameRate: { ideal: 30, max: 60 },
  },
} as const;