import {SizeVariant} from "@/shared/types/design";

export const breakpoints: Record<SizeVariant, number> = {
  xs: 420,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
} as const;