import {CardProps} from "./card.props";
import clsx from "clsx";

export function Card({ children, className, ...rest }: CardProps) {
  const combinedClasses = clsx(
    'bg-neutral-100 rounded-2xl sm:rounded-3xl overflow-hidden p-3 lg:p-4',
    className
  )

  return <div {...rest} className={combinedClasses}>{children}</div>
}