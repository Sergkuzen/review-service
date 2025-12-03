import styles from './container.module.css'
import {ContainerProps} from "./container.props";
import clsx from "clsx";

export function Container({ children, className, ...props }: ContainerProps) {
  const combinedClasses = clsx(
    styles.container,
    className
  )

  return <div {...props} className={combinedClasses}>{children}</div>
}