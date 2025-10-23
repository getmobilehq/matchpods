/**
 * Onboarding Hook
 * Manages multi-step questionnaire state and progress
 */

'use client'

import { useState, useCallback } from 'react'
import type { CompatibilityProfile } from '@/types'

const TOTAL_STEPS = 6

export function useOnboarding() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Partial<CompatibilityProfile>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const progress = (currentStep / TOTAL_STEPS) * 100

  const updateField = useCallback((field: keyof CompatibilityProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error for this field when updated
    setErrors(prev => {
      const newErrors = { ...prev }
      delete newErrors[field]
      return newErrors
    })
  }, [])

  const updateMultipleFields = useCallback((fields: Partial<CompatibilityProfile>) => {
    setFormData(prev => ({ ...prev, ...fields }))
  }, [])

  const nextStep = useCallback(() => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(prev => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentStep])

  const prevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [currentStep])

  const goToStep = useCallback((step: number) => {
    if (step >= 1 && step <= TOTAL_STEPS) {
      setCurrentStep(step)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const validateStep = useCallback((step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1: // Basic Info
        if (!formData.churchAttendance) newErrors.churchAttendance = 'Required'
        if (!formData.prayerFrequency) newErrors.prayerFrequency = 'Required'
        if (!formData.bibleStudy) newErrors.bibleStudy = 'Required'
        if (!formData.spiritualGrowthPriority) newErrors.spiritualGrowthPriority = 'Required'
        break

      case 2: // Faith & Values
        if (!formData.faithInRelationship || formData.faithInRelationship.length < 20) {
          newErrors.faithInRelationship = 'Please share more (at least 20 characters)'
        }
        if (!formData.coreValues || formData.coreValues.length < 3) {
          newErrors.coreValues = 'Please select at least 3 core values'
        }
        if (!formData.lifePurpose || formData.lifePurpose.length < 20) {
          newErrors.lifePurpose = 'Please share more (at least 20 characters)'
        }
        break

      case 3: // Emotional Patterns
        if (!formData.loveLanguage) newErrors.loveLanguage = 'Required'
        if (!formData.attachmentStyle) newErrors.attachmentStyle = 'Required'
        if (!formData.conflictResolution) newErrors.conflictResolution = 'Required'
        if (!formData.emotionalNeeds || formData.emotionalNeeds.length < 20) {
          newErrors.emotionalNeeds = 'Please share more (at least 20 characters)'
        }
        break

      case 4: // Lifestyle
        if (!formData.lifeStage) newErrors.lifeStage = 'Required'
        if (!formData.socialEnergy) newErrors.socialEnergy = 'Required'
        if (!formData.idealWeekend || formData.idealWeekend.length < 20) {
          newErrors.idealWeekend = 'Please share more (at least 20 characters)'
        }
        if (!formData.fitnessImportance) newErrors.fitnessImportance = 'Required'
        break

      case 5: // Preferences
        if (!formData.communicationStyle) newErrors.communicationStyle = 'Required'
        if (!formData.humorStyle) newErrors.humorStyle = 'Required'
        if (!formData.intellectualConnection) newErrors.intellectualConnection = 'Required'
        if (!formData.physicalAttractionImportance) newErrors.physicalAttractionImportance = 'Required'
        break

      case 6: // Final Reflection
        if (!formData.relationshipGoals || formData.relationshipGoals.length < 20) {
          newErrors.relationshipGoals = 'Please share more (at least 20 characters)'
        }
        if (!formData.growthAreas || formData.growthAreas.length < 20) {
          newErrors.growthAreas = 'Please share more (at least 20 characters)'
        }
        if (!formData.idealPartner || formData.idealPartner.length < 20) {
          newErrors.idealPartner = 'Please share more (at least 20 characters)'
        }
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData])

  const reset = useCallback(() => {
    setCurrentStep(1)
    setFormData({})
    setErrors({})
  }, [])

  return {
    currentStep,
    totalSteps: TOTAL_STEPS,
    progress,
    formData,
    errors,
    updateField,
    updateMultipleFields,
    nextStep,
    prevStep,
    goToStep,
    validateStep,
    reset,
  }
}
