import styles from './nav-effect.module.css'
import React, {CSSProperties, useEffect, useState, useRef} from "react";
import {NavEffectProps} from "./nav-effect.props";

export function NavEffect({ link, state, onRouterPush }: NavEffectProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [elStyle, setElStyle] = useState<CSSProperties>(state.style)

  useEffect(() => {
    const { style, newX } = state
    setElStyle({ ...style, left: newX + "px", transitionDuration: '300ms' });
    const timerId = setTimeout(function () {
      onRouterPush(link);
    }, 200)
    return () => clearTimeout(timerId)
  }, [state]);


  return (
    <div
      ref={elementRef}
      className={styles['nav-effect']}
      style={elStyle}
    ></div>
  )
}