import {ReactNode} from "react";

export interface PopUpProps {
  label: string;
  children: ReactNode;
  classNameWrapper?: string;
}