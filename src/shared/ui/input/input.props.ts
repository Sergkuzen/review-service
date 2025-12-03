import {InputHTMLAttributes, ReactNode, Ref} from "react";
import {ComponentSize} from "@/shared/types/design";

type BaseInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "size" | "type"
> & {
    type?: "text" | "password" | "email" | "number";
    className?: string | string[];
    size?: ComponentSize;
    responsive?: 'all' | 'sm-md' | 'md-lg' | 'sm-lg';
    ref?: Ref<HTMLInputElement>;
    fullWidth?: boolean;
};

type WithIcon = BaseInputProps & {
    icon: ReactNode;
    wrapperClassName?: string | string[];
};

type WithoutIcon = BaseInputProps & {
    icon?: never;
    wrapperClassName?: never;
};

export type InputProps = WithIcon | WithoutIcon;

// export type InputProps = BaseInputProps & ({
//     label?: never;
//     labelClassNames?: never
// } | {
//     label: string;
//     labelClassNames?: string | string[];
// });