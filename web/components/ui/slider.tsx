/**
 * Slider Component
 * For rating scales (1-10)
 */

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SliderProps {
  label?: string
  value: number
  onChange: (value: number) =>void
  min?: number
  max?: number
  step?: number
  showValue?: boolean
  labels?: { min?: string; max?: string }
  className?: string
  error?: string
}

function Slider({
  label,
  value,
  onChange,
  min = 1,
  max = 10,
  step = 1,
  showValue = true,
  labels,
  className,
  error
}: SliderProps) {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">{label}</label>
          {showValue && (
            <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-700">
              {value}
            </span>
          )}
        </div>
      )}

      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={cn(
            'h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200',
            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
            '[&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-600 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:hover:bg-primary-700 [&::-webkit-slider-thumb]:active:scale-110',
            '[&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary-600 [&::-moz-range-thumb]:transition-all [&::-moz-range-thumb]:hover:bg-primary-700 [&::-moz-range-thumb]:active:scale-110',
            error && 'bg-red-100'
          )}
          style={{
            background: `linear-gradient(to right, rgb(1 87 159) 0%, rgb(1 87 159) ${
              ((value - min) / (max - min)) * 100
            }%, rgb(229 231 235) ${((value - min) / (max - min)) * 100}%, rgb(229 231 235) 100%)`,
          }}
        />

        {labels && (
          <div className="mt-2 flex justify-between text-xs text-gray-600">
            <span>{labels.min || min}</span>
            <span>{labels.max || max}</span>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export { Slider }
