import {SkeletonProps} from "./skeleton.props";
import clsx from "clsx";
import styles from './skeleton.module.css'

export function Skeleton({ className, ...props }: SkeletonProps) {
  const combinedClasses = clsx(
    styles.skeleton,
    className
  )
  return <div {...props} className={combinedClasses}></div>
}