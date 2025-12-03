'use client'

import { RecommendRateProps } from "./recommend-rate.props";
import {useState} from "react";
import { useCountUp } from "use-count-up";
import styles from "./recommend-rate.module.css";
import clsx from "clsx";
import { useInView } from "react-intersection-observer";
import {Paragraph, Span} from "../typography";

export function RecommendRate(props: RecommendRateProps) {
  const {
    percent,
    animated,
    canRecommended,
    size,
    className,
    fallback,
  } = props
  const [colorClass, setColorClass] = useState<string | null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  const getComponentStyle = (value: number) => {
    if (value >= 70) return styles.success;
    if (value >= 40) return styles.warning;
    return styles.danger;
  };

  const { value: animatedValue } = useCountUp({
    isCounting: animated && canRecommended && inView,
    start: 0,
    end: percent,
    duration: 1,
    easing: "linear",
    onUpdate: (value) => {
      const correctValue = Number(value) || 0;
      const newColor = getComponentStyle(correctValue);
      if (newColor !== colorClass) setColorClass(newColor);
    },
  });

  const finalColorClass = animated ? colorClass : getComponentStyle(percent);
  const displayValue = (animated && canRecommended) ? animatedValue : percent;
  const fallbackClass = fallback ? styles.fallback : null;

  if (!canRecommended) {
    return (
      <Paragraph size={size} className={clsx(styles.text, styles.info, className, fallbackClass)}>
        Отзывы не найдены
      </Paragraph>
    );
  }

  return (
    <Paragraph size={size} ref={ref} className={clsx(styles.text, finalColorClass, className, fallbackClass)}>
      Рекомендуют <Span>{displayValue}</Span>%
    </Paragraph>
  );
}