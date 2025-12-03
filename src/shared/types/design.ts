export type ColorVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'light' | 'dark';
export type SizeVariant = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export type StatusColor = Extract<ColorVariant, 'success' | 'warning' | 'danger' | 'info'>;
export type BrandColor = Extract<ColorVariant, 'primary' | 'accent' | 'secondary'>;
export type NeutralColor = Extract<ColorVariant, 'light' | 'dark'>;
export type InteractiveColor = Extract<ColorVariant, 'primary' | 'secondary' | 'success' | 'danger'>;

export type CompactSize = Extract<SizeVariant, 'xs' | 'sm'>;
export type StandardSize = Extract<SizeVariant, 'md' | 'lg'>;
export type LargeSize = Extract<SizeVariant, 'xl' | 'xxl'>;
export type ComponentSize = Extract<SizeVariant, 'sm' | 'md' | 'lg'>;

export type ButtonColor = InteractiveColor | NeutralColor;
export type AlertColor = StatusColor;
export type TextSize = Exclude<SizeVariant, 'xl' | 'xxl'>;