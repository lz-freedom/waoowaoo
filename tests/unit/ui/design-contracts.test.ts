import { describe, expect, it } from 'vitest'
import { badgeVariants } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { inputVariants } from '@/components/ui/input'
import { selectTriggerVariants } from '@/components/ui/select'

function includesClasses(target: string, expectedClasses: string[]): boolean {
  return expectedClasses.every((className) => target.includes(className))
}

describe('UI 设计契约', () => {
  it('按钮尺寸契约应符合统一基线', () => {
    const defaultClasses = buttonVariants({ size: 'default' })
    const compactClasses = buttonVariants({ size: 'compact' })
    const iconClasses = buttonVariants({ size: 'icon' })
    const largeClasses = buttonVariants({ size: 'large' })

    expect(includesClasses(defaultClasses, ['h-9', 'text-[13px]'])).toBe(true)
    expect(includesClasses(compactClasses, ['h-8', 'text-[13px]'])).toBe(true)
    expect(includesClasses(iconClasses, ['h-7', 'w-7'])).toBe(true)
    expect(includesClasses(largeClasses, ['h-10', 'text-[14px]'])).toBe(true)
  })

  it('徽标变体契约应包含 tag 与 count 语义', () => {
    const tagClasses = badgeVariants({ variant: 'tag' })
    const countClasses = badgeVariants({ variant: 'count' })

    expect(includesClasses(tagClasses, ['bg-accent/[0.16]', 'text-accent'])).toBe(true)
    expect(includesClasses(countClasses, ['rounded-full', 'normal-case'])).toBe(true)
  })

  it('输入框与选择器尺寸契约应一致', () => {
    const inputDefaultClasses = inputVariants({ controlSize: 'default' })
    const inputLargeClasses = inputVariants({ controlSize: 'large' })
    const selectCompactClasses = selectTriggerVariants({ controlSize: 'compact' })
    const selectLargeClasses = selectTriggerVariants({ controlSize: 'large' })

    expect(includesClasses(inputDefaultClasses, ['h-9', 'text-[13px]'])).toBe(true)
    expect(includesClasses(inputLargeClasses, ['h-10', 'text-[14px]'])).toBe(true)
    expect(includesClasses(selectCompactClasses, ['h-8', 'text-[13px]'])).toBe(true)
    expect(includesClasses(selectLargeClasses, ['h-10', 'text-[14px]'])).toBe(true)
  })
})
