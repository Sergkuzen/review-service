import {HTMLAttributes} from "react";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  className?: string | string[];
}