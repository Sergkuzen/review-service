import {ReactNode} from "react";

export interface ActivityProps {
  mode?: "visible" | "hidden";
  children: ReactNode;
  className?: string;
}