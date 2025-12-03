import type {AnchorHTMLAttributes, HTMLAttributes, ButtonHTMLAttributes, ReactNode} from "react";
import {ColorVariant, ComponentSize} from "@/shared/types/design";

export type BaseProps = {
    children?: ReactNode;
    size?: ComponentSize;
    className?: string | string[];
    color?: ColorVariant;
    isDisabled?: boolean;
    isShadow?: boolean;
    isLoading?: boolean;
    responsive?: 'all' | 'sm-md' | 'md-lg' | 'sm-lg';
    variant?: 'filled' | 'outline';
};

export type ButtonProps =
    | (BaseProps & {
    as?: 'button';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'disabled' | 'className'>)
    | (BaseProps & {
    as: 'a';
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color' | 'className'>)
    | (BaseProps & {
    as: 'div';
} & Omit<HTMLAttributes<HTMLDivElement>, 'color' | 'className'>);