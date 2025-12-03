import {FontSizeVariants} from "@/shared/types/tailwind";

export interface RecommendRateProps {
  percent: number;
  size?: FontSizeVariants;
  animated?: boolean;
  canRecommended?: boolean;
  className?: string;
  fallback?: boolean;
}
