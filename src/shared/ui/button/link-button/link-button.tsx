import Link from "next/link";
import React from "react";
import {LinkButtonProps} from "./link-button.props";
import styles from '../button.module.css'
import clsx from "clsx";

export function LinkButton(props: LinkButtonProps) {
    const {
        children,
        size = 'md',
        color = 'primary',
        className,
        isDisabled = false,
        variant = 'filled',
        ...rest
    } = props;

    const disabled = isDisabled ? styles['disabled'] : ''
    const combinedClasses = clsx(
        styles.btn,
        styles[size],
        styles[color],
        styles[variant],
        disabled,
        className
    );

    return (
        <Link
            {...rest}
            className={combinedClasses}
        >
            {children}
        </Link>
    )
}