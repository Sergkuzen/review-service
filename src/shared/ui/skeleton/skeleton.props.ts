import { HTMLAttributes } from "react";

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  className?: string | string[];
}