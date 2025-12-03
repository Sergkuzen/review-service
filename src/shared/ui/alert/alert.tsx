import {AlertProps} from "./alert.props";
import styles from './alert.module.css'
import clsx from "clsx";

export function Alert(props: AlertProps) {
  const {
    withIcon = false,
    variant = 'secondary',
    size = 'md',
    label
  } = props

  const combinedClasses = clsx(
    styles.alert,
    styles[size],
    styles[variant],
    styles.responsive,
  )

  return (
    <div className={combinedClasses}>
      {withIcon && ('')}
      <div>{label}</div>
    </div>
  )
}