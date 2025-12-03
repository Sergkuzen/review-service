import {HTMLAttributes, ReactNode} from 'react'

export interface ContainerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className'> {
  children?: ReactNode;
  className?: string | string[]
}