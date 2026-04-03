import { cn } from '@/lib/utils'

interface SectionTagProps {
  children: React.ReactNode
  light?: boolean
  className?: string
  centered?: boolean
}

export default function SectionTag({ children, light, className, centered }: SectionTagProps) {
  return (
    <div className={cn(
      'fd-section-tag',
      light && 'fd-section-tag--light',
      centered && 'justify-center',
      className
    )}>
      {children}
    </div>
  )
}
