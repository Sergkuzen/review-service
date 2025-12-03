'use client'

import { PopUpProps } from "./pop-up.props";
import styles from "./pop-up.module.css";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import clsx from "clsx";

gsap.registerPlugin(useGSAP);

export function PopUp({ label, children, classNameWrapper }: PopUpProps) {
  const [visible, setVisible] = useState(false);
  const popUpRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!popUpRef.current) return;

    if (visible) {
      gsap.fromTo(
        popUpRef.current,
        { opacity: 0, y: 5 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.to(popUpRef.current, {
        opacity: 0,
        y: 5,
        duration: 0.2,
        ease: "power2.in",
      });
    }
  }, [visible]);

  return (
    <div
      className={clsx(
        styles.wrapper,
        classNameWrapper
      )}
      ref={containerRef}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div ref={popUpRef} className={styles["pop-up"]}>
          {label}
        </div>
      )}
    </div>
  );
}