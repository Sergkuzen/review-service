import clsx from "clsx";
import styles from "./nav-link.module.css";
import {NavLinkProps} from "./nav-link.props";
import {memo} from "react";
import {Span} from "@/shared/ui/typography";

export const NavLink = memo<NavLinkProps>(function NavLink({ val, pathname, hasNavEffectProps, onChangePage }) {
  return (
    <a href={val.to}
       className={clsx(
         styles.item,
         {[styles.active]: val.to === pathname && !hasNavEffectProps}
       )}
       onClick={onChangePage}
    >
      <Span size="sm" isAdaptive={false} weight="medium" className={clsx(
        styles.label,
        { [styles.active]: val.to === pathname }
      )}>{val.label}</Span>
    </a>
  )
})