import {cloneElement} from "react";
import {AdaptiveSvgProps} from "./adaptive-svg.props";
import clsx from "clsx";

export function AdaptiveSvg({ element, className, ...rest }: AdaptiveSvgProps) {
  const SvgComponent = cloneElement(element, {
    ...rest,
    className: [element.props.className, 'w-full h-full inline-block'].filter(Boolean).join(" "),
  });
  const combinedClasses = clsx(
    'flex items-center h-full',
    className
  )

  return (
    <div className={combinedClasses}>
      {SvgComponent}
    </div>
  )
}