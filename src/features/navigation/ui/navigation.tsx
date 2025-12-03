'use client'

import styles from "./navigation.module.css";
import {guestRoutesList} from "@/shared/router";
import {NavLink, NavEffect, NavEffectStyleProps} from "@/entities/navigation";
import {MouseEvent, useCallback, useEffect, useRef, useState} from "react";
import {usePathname, useRouter} from "next/navigation";
import {NavigationProps} from "./navigation.props";
import clsx from "clsx";

export function Navigation({ className }: NavigationProps) {
  const router = useRouter();
  const pathname  = usePathname()
  const nav = useRef<HTMLDivElement | null>(null)
  const [navEffectStyleProps, setNavEffectStyleProps] = useState<NavEffectStyleProps | false>(false)

  const handleChangePage = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const el = e.currentTarget
    const newPathname = el.getAttribute('href') || '/'
    const oldEl = Array.from(nav.current?.querySelectorAll('a') || [])
      .find(link => link.getAttribute('href') === pathname)
    if (!oldEl) {
      router.push(newPathname)
      setNavEffectStyleProps(false)
      return;
    }
    const linkX = el.offsetLeft
    const oldLinkX = oldEl!.offsetLeft
    const oldStyles = window.getComputedStyle(oldEl!);
    setNavEffectStyleProps({
      link: newPathname,
      state: {
        newX: linkX,
        style: {
          width: el.offsetWidth + 'px',
          height: el.offsetHeight + 'px',
          borderRadius: oldStyles.borderRadius,
          left: oldLinkX + 'px',
        },
      }
    })
  }, [pathname])

  useEffect(() => {
    const routes = guestRoutesList.map(item => item.to)
    if (pathname && !routes.includes(pathname)) {
      setNavEffectStyleProps(false)
    }
  }, [pathname]);

  const combinedClasses = clsx(
    styles.nav,
    className
  )

  return (
    <nav className={combinedClasses} ref={nav}>
      {guestRoutesList.map(link => (
        <NavLink
          val={link}
          pathname={pathname}
          hasNavEffectProps={!!navEffectStyleProps}
          onChangePage={handleChangePage}
          key={link.id}
        />
      ))}
      {navEffectStyleProps && <NavEffect {...navEffectStyleProps} onRouterPush={router.push} />}
    </nav>
  )
}