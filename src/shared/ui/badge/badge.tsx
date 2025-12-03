import {BadgeProps} from "./badge.props";
import styles from './badge.module.css'
import clsx from "clsx";

export function Badge({ children, className, ...props }: BadgeProps) {
  const combinedClasses = clsx(
    styles.badge,
    className
  )
  return (
    <div {...props} className={combinedClasses}>
      {children}
    </div>
  )
}