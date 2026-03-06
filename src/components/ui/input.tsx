import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const inputVariants = cva(
  'flex w-full rounded-sm border border-input bg-background font-mono text-foreground ring-offset-background placeholder:text-tertiary',
  {
    variants: {
      controlSize: {
        compact: 'h-8 px-3 text-[13px]',
        default: 'h-9 px-3 text-[13px]',
        large: 'h-10 px-3 text-[14px]',
      },
    },
    defaultVariants: {
      controlSize: 'default',
    },
  },
)

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
  VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, controlSize, ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        inputVariants({ controlSize }),
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
})
Input.displayName = 'Input'

export { Input, inputVariants }
