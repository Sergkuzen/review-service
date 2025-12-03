import {MouseEvent} from "react";
import {RouteItem} from "@/shared/router";

export interface NavLinkProps {
  val: RouteItem;
  pathname: string | null;
  hasNavEffectProps: boolean;
  onChangePage: (e: MouseEvent<HTMLAnchorElement>) => void
}
