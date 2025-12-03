import {BaseProps} from '../button.props';
import type {AnchorHTMLAttributes} from "react";

export type LinkButtonProps = BaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string; // делаем обязательным
}