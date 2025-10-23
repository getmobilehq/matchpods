/**
 * Progress Component
 * Shows onboarding progress with encouraging messaging
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ProgressProps {
  value: number // 0-100
  max?: number
  label?: string
  showPercentage?: boolean
  className?: string
}

function Progress({
  value,
  max = 100,
  label,
  showPercentage = true,
  className
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="mb-2 flex items-center justify-between text-sm">
          {label && <span className="font-medium text-gray-700">{label}</span>}
          {showPercentage && (
            <span className="text-gray-600">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export { Progress }
