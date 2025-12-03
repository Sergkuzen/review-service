import {HTMLAttributes} from "react";

export interface BadgeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  className?: string | string[];
}