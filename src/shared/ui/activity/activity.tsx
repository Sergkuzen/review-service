import {ActivityProps} from "./activity.props";

export function Activity({ mode = "visible", children, className }: ActivityProps) {
  return (
    <div
      className={className}
      style={{ display: mode === "visible" ? undefined : "none" }}
    >
      {children}
    </div>
  );
}