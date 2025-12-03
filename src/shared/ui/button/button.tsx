import {ButtonProps} from "./button.props";
import clsx from "clsx";
import React from "react";
import styles from './button.module.css'
import {Spinner} from "@/shared/ui/spinner";

export function Button(props: ButtonProps) {
  const {
    as = 'button',
    children,
    size = 'md',
    color = 'primary',
    className,
    variant = 'filled',
    isDisabled,
    isShadow,
    isLoading,
    responsive,
    ...rest
  } = props;

  const disabled = isDisabled ? styles['disabled'] : ''
  const shadow = isShadow ? styles['shadow'] : ''
  const responsiveVariants = {
    'all': styles['responsive-all'],
    'sm-md': styles['responsive-sm-md'],
    'md-lg': styles['responsive-md-lg'],
    'sm-lg': styles['responsive-sm-lg'],
  }
  const responsiveStyle = responsive ? responsiveVariants[responsive] : ''
  const combinedClasses = clsx(
    styles.btn,
    styles[size],
    styles[color],
    styles[variant],
    shadow,
    disabled,
    responsiveStyle,
    className
  );

  switch (as) {
    case 'a':
      const aProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          {...aProps}
          className={combinedClasses}
        >
          {children}
        </a>
      );
    case 'div':
      const divProps = rest as React.HTMLAttributes<HTMLDivElement>;
      return (
        <div
          {...divProps}
          role="button"
          className={clsx(combinedClasses, {
            [styles.loading]: isLoading,
          })}
        >
          {isLoading && <Spinner size={size}/>}
          {children}
        </div>
      );
    default:
      const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
      return (
        <button
          {...buttonProps}
          className={clsx(combinedClasses, {
            [styles.loading]: isLoading,
          })}
        >
          {isLoading && <Spinner size={size}/>}
          {children}
        </button>
      );
  }
}