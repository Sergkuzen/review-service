import {InputProps} from "./input.props";
import clsx from "clsx";
import styles from './input.module.css'

export function Input(props: InputProps) {
  const {
    className,
    icon,
    size = 'md',
    type = 'text',
    wrapperClassName,
    responsive,
    fullWidth = false,
    ...rest
  } = props

  const responsiveVariants = {
    'all': styles['responsive-all'],
    'sm-md': styles['responsive-sm-md'],
    'md-lg': styles['responsive-md-lg'],
    'sm-lg': styles['responsive-sm-lg'],
  }
  const responsiveStyle = responsive ? responsiveVariants[responsive] : ''
  const fullWidthStyle = fullWidth ? styles['full-width'] : ''
  const combinedClassesInput = clsx(
    styles.input,
    styles[size],
    responsiveStyle,
    fullWidthStyle,
    className,
  )

  if (icon) {
    const combinedClassesWrapper = clsx(
      styles.wrapper,
      fullWidthStyle,
      wrapperClassName
    )
    return (
      <div className={combinedClassesWrapper}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <input {...rest} type={type} className={clsx(combinedClassesInput, styles['with-icon'])}/>
      </div>
    )
  }

  return <input {...rest} type={type} className={combinedClassesInput}/>
}