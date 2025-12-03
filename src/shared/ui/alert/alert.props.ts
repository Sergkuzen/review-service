import {ComponentSize, InteractiveColor} from "@/shared/types/design";

export interface AlertProps {
  withIcon?: boolean;
  variant?: InteractiveColor;
  size?: ComponentSize;
  label: string;
}