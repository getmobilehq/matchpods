/**
 * Checkbox Component
 * For multi-select options (core values, dealbreakers)
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  description?: string
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="relative flex items-start">
        <div className="flex h-6 items-center">
          <input
            id={inputId}
            ref={ref}
            type="checkbox"
            className={cn(
              'h-5 w-5 cursor-pointer rounded border-gray-300 text-primary-600 transition-colors',
              'focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              'disabled:cursor-not-allowed disabled:opacity-50',
              className
            )}
            {...props}
          />
        </div>
        <div className="ml-3 text-sm">
          <label
            htmlFor={inputId}
            className="cursor-pointer font-medium text-gray-700 select-none"
          >
            {label}
          </label>
          {description && (
            <p className="text-gray-600">{description}</p>
          )}
        </div>
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export { Checkbox }
