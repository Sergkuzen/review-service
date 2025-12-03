import {ChangeEvent, FocusEvent} from "react";

export interface SearchBarProps {
  name?: string;
  changeTypedStatus?: (status: boolean) => void;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onFocus?: (e: FocusEvent<HTMLInputElement>) => void;
  autoFocus?: boolean;
  fullWidth?: boolean;
}