import clsx from "clsx";
import { TextProps, TextElement } from "./typography.props";
import { FontWeightVariants, FontSizeVariants } from "@/shared/types/tailwind";
import React from "react";

export function TypographyBase<T extends keyof TextElement>(props: TextProps<T>) {
  const {
    children,
    as,
    weight,
    size,
    isAdaptive = true,
    className,
    ...rest
  } = props;

  const Tag: React.ElementType = as;

  const isHeading = !['div', 'span', 'p'].includes(Tag);

  const defaultWeight = !isHeading ? 'normal' : 'medium';

  const defaultSizes: Partial<Record<keyof TextElement, FontSizeVariants>> = {
    h1: '3xl',
    h2: '2xl',
    h3: 'xl',
    h4: 'lg',
    h5: 'base',
    h6: 'sm',
    div: 'base',
    p: 'base',
  };

  const fontWeights: Record<FontWeightVariants, string> = {
    thin: 'font-thin',
    extralight: 'font-extralight',
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
    extrabold: 'font-extrabold',
    black: 'font-black',
  };

  const fontSizes: Record<FontSizeVariants, string> = {
    tiny: 'text-tiny',
    xs: isAdaptive ? 'text-tiny md:text-xs' : 'text-xs',
    sm: isAdaptive ? 'text-xs md:text-sm' : 'text-sm',
    base: isAdaptive ? 'text-sm md:text-base' : 'text-base',
    lg: isAdaptive ? 'text-base md:text-lg' : 'text-lg',
    xl: isAdaptive ? 'text-lg md:text-xl' : 'text-xl',
    '2xl': isAdaptive ? 'text-xl md:text-2xl' : 'text-2xl',
    '3xl': isAdaptive ? 'text-2xl md:text-3xl' : 'text-3xl',
    '4xl': isAdaptive ? 'text-3xl md:text-4xl' : 'text-4xl',
    '5xl': isAdaptive ? 'text-4xl md:text-5xl' : 'text-5xl',
    '6xl': isAdaptive ? 'text-5xl md:text-6xl' : 'text-6xl',
    '7xl': isAdaptive ? 'text-6xl md:text-7xl' : 'text-7xl',
    '8xl': isAdaptive ? 'text-7xl md:text-8xl' : 'text-8xl',
    '9xl': isAdaptive ? 'text-8xl md:text-9xl' : 'text-9xl',
  };

  const defaultSize = defaultSizes[Tag];
  const fontSize = size
    ? fontSizes[size]
    : defaultSize
      ? fontSizes[defaultSize]
      : null;
  const fontWeight = weight ? fontWeights[weight] : fontWeights[defaultWeight];

  return (
    <Tag
      {...rest}
      className={clsx(fontSize, fontWeight, className)}
    >
      {children}
    </Tag>
  );
}