import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[12px] tracking-[0.08em] uppercase transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-border bg-card text-foreground',
        outline: 'border-border bg-transparent text-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        tag: 'rounded-full border-accent/45 bg-accent/[0.16] px-2.5 text-accent',
        count: 'rounded-full border-border bg-muted px-1.5 py-0 text-[11px] font-semibold tracking-normal normal-case text-foreground',
        status: 'border-border bg-muted/40 text-muted-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
