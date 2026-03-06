import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm border font-mono text-[13px] leading-none tracking-[0.02em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
  {
    variants: {
      variant: {
        default: 'border-primary bg-primary text-primary-foreground hover:border-[color:var(--accent-dim)] hover:bg-[color:var(--accent-dim)]',
        secondary: 'border-border bg-card text-foreground hover:border-accent/35 hover:bg-accent/[0.06] hover:text-accent',
        outline: 'border-border bg-background text-foreground hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent',
        ghost: 'border-transparent bg-transparent text-secondary hover:border-border hover:bg-[color:var(--bg-hover)] hover:text-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground hover:brightness-95',
      },
      size: {
        default: 'h-9 px-4',
        sm: 'h-8 px-3 text-[13px]',
        compact: 'h-8 px-3 text-[13px]',
        lg: 'h-10 px-5 text-[14px]',
        large: 'h-10 px-5 text-[14px]',
        icon: 'h-7 w-7 p-0 text-[13px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, disabled, children, ...props }, ref) => {
    const resolvedDisabled = disabled || loading

    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size }), className)}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      )
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        disabled={resolvedDisabled}
        {...props}
      >
        {loading ? (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
        ) : null}
        {children}
      </button>
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
