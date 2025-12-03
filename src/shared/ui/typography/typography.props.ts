import {HTMLAttributes, Ref} from "react";
import {FontSizeVariants, FontWeightVariants} from "@/shared/types/tailwind";

export type TextElement = {
  h1: HTMLAttributes<HTMLHeadingElement>;
  h2: HTMLAttributes<HTMLHeadingElement>;
  h3: HTMLAttributes<HTMLHeadingElement>;
  h4: HTMLAttributes<HTMLHeadingElement>;
  h5: HTMLAttributes<HTMLHeadingElement>;
  h6: HTMLAttributes<HTMLHeadingElement>;

  p: HTMLAttributes<HTMLParagraphElement>;
  span: HTMLAttributes<HTMLSpanElement>;
  div: HTMLAttributes<HTMLDivElement>;
};

export type TextProps<T extends keyof TextElement> = {
  as: T;
  className?: string | string[];
  weight?: FontWeightVariants;
  size?: FontSizeVariants;
  isAdaptive?: boolean;
} & Omit<TextElement[T], "className">;

export type HeadingTags = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export type HeadingProps = TextProps<HeadingTags> & { ref?: Ref<HTMLHeadingElement> };
export type ParagraphProps = Omit<TextProps<'p'>, "as"> & { ref?: Ref<HTMLParagraphElement> };
export type SpanProps = Omit<TextProps<'span'>, "as"> & { ref?: Ref<HTMLSpanElement> };
export type DivProps = Omit<TextProps<'div'>, "as"> & { ref?: Ref<HTMLDivElement> };
