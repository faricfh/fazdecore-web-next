import { cn } from '@/lib/utils'
import { CSSProperties } from 'react'

interface SkeletonProps {
  className?: string
  light?: boolean
  style?: CSSProperties
}

export function Skeleton({ className, light, style }: SkeletonProps) {
  return (
    <div
      className={cn(
        light ? 'fd-skeleton-light' : 'fd-skeleton',
        className
      )}
      style={style}
    />
  )
}
