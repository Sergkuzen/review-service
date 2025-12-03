type TailwindVariant<T extends string> =
  | T
  | `hover:${T}`
  | `focus:${T}`
  | `active:${T}`
  | `md:${T}`
  | `sm:${T}`
  | `lg:${T}`
  | `xl:${T}`
  | `2xl:${T}`;

export type FontWeightVariants = 'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
export type FontWeight = TailwindVariant<`font-${FontWeightVariants}`>

export type FontSizeVariants = 'tiny' | 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
export type FontSize = TailwindVariant<`text-${FontSizeVariants}`>

export type ScreenBreakpoints = 'sm' | 'md' | 'lg' | 'xl' | '2xl';