import {ReactElement, SVGAttributes, SVGProps} from "react";

export interface AdaptiveSvgProps extends Omit<SVGAttributes<SVGSVGElement>, 'className'>{
  element: ReactElement<SVGProps<SVGSVGElement>>;
  className?: string | string[];
}