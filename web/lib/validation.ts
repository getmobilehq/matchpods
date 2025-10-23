/**
 * Input Validation Schemas
 * Uses Zod for type-safe validation and XSS protection
 */

import { z } from 'zod'
import {
  Gender,
  Denomination,
  LoveLanguage,
  AttachmentStyle,
  LifeStage
} from '@/types'

/**
 * Sanitize HTML to prevent XSS
 */
export function sanitizeHtml(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim()
}

/**
 * User Profile Validation
 */
export const userProfileSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .transform(sanitizeHtml),

  email: z.string()
    .email('Invalid email address')
    .toLowerCase(),

  age: z.number()
    .int()
    .min(18, 'You must be at least 18 years old')
    .max(120, 'Invalid age'),

  gender: z.nativeEnum(Gender),

  denomination: z.nativeEnum(Denomination),

  location: z.object({
    city: z.string().min(1).max(100).transform(sanitizeHtml),
    country: z.string().min(1).max(100).transform(sanitizeHtml),
    state: z.string().max(100).transform(sanitizeHtml).optional(),
  }),

  bio: z.string()
    .max(500, 'Bio must be less than 500 characters')
    .transform(sanitizeHtml)
    .optional(),
})

/**
 * Compatibility Profile Validation
 */
export const compatibilityProfileSchema = z.object({
  // Spiritual Life
  churchAttendance: z.enum(['Weekly', 'Monthly', 'Occasionally', 'Rarely']),
  prayerFrequency: z.enum(['Multiple times daily', 'Daily', 'Weekly', 'Occasionally']),
  bibleStudy: z.enum(['Daily', 'Weekly', 'Monthly', 'Occasionally']),
  spiritualGrowthPriority: z.number().int().min(1).max(10),
  faithInRelationship: z.string()
    .min(20, 'Please share more about your faith (at least 20 characters)')
    .max(500, 'Response must be less than 500 characters')
    .transform(sanitizeHtml),

  // Core Values
  coreValues: z.array(z.string().transform(sanitizeHtml))
    .min(3, 'Please select at least 3 core values')
    .max(8, 'Please select no more than 8 core values'),
  lifePurpose: z.string()
    .min(20, 'Please share more about your life purpose')
    .max(500)
    .transform(sanitizeHtml),
  careAboutMost: z.string()
    .min(20)
    .max(500)
    .transform(sanitizeHtml),

  // Emotional Compatibility
  loveLanguage: z.nativeEnum(LoveLanguage),
  attachmentStyle: z.nativeEnum(AttachmentStyle),
  conflictResolution: z.enum(['Direct', 'Reflective', 'Avoidant']),
  emotionalExpression: z.enum(['Very Open', 'Moderately Open', 'Reserved']),
  emotionalNeeds: z.string()
    .min(20)
    .max(500)
    .transform(sanitizeHtml),

  // Lifestyle
  lifeStage: z.nativeEnum(LifeStage),
  socialEnergy: z.enum(['High', 'Balanced', 'Selective']),
  idealWeekend: z.string()
    .min(20)
    .max(500)
    .transform(sanitizeHtml),
  fitnessImportance: z.number().int().min(1).max(10),

  // Chemistry & Communication
  communicationStyle: z.enum(['Thinker', 'Feeler', 'Doer']),
  humorStyle: z.enum(['Playful', 'Sarcastic', 'Dry', 'Wholesome']),
  intellectualConnection: z.number().int().min(1).max(10),
  physicalAttractionImportance: z.number().int().min(1).max(10),

  // Dealbreakers & Goals
  dealbreakers: z.array(z.string().transform(sanitizeHtml))
    .max(5, 'Please select no more than 5 dealbreakers'),
  relationshipGoals: z.string()
    .min(20)
    .max(500)
    .transform(sanitizeHtml),
  growthAreas: z.string()
    .min(20)
    .max(500)
    .transform(sanitizeHtml),
  idealPartner: z.string()
    .min(20)
    .max(500)
    .transform(sanitizeHtml),
})

/**
 * Authentication Validation
 */
export const signUpSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase(),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string(),
  terms: z.boolean().refine(val => val === true, {
    message: 'You must accept the terms and conditions',
  }),
  privacy: z.boolean().refine(val => val === true, {
    message: 'You must accept the privacy policy',
  }),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const signInSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase(),
  password: z.string().min(1, 'Password is required'),
})

/**
 * User Report Validation
 */
export const userReportSchema = z.object({
  reportedUserId: z.string().uuid(),
  reportType: z.enum([
    'inappropriate_content',
    'harassment',
    'fake_profile',
    'safety_concern',
    'spam',
    'other'
  ]),
  description: z.string()
    .min(20, 'Please provide more details (at least 20 characters)')
    .max(1000, 'Description must be less than 1000 characters')
    .transform(sanitizeHtml),
})

/**
 * Pod Feedback Validation
 */
export const podFeedbackSchema = z.object({
  podSessionId: z.string().uuid(),
  emotionalTone: z.enum(['positive', 'neutral', 'concerned', 'uncomfortable']),
  continueMatching: z.boolean(),
  feedback: z.string()
    .max(1000)
    .transform(sanitizeHtml)
    .optional(),
  safetyFlags: z.array(z.string()).optional(),
})

/**
 * Type exports for use in components
 */
export type UserProfileInput = z.infer<typeof userProfileSchema>
export type CompatibilityProfileInput = z.infer<typeof compatibilityProfileSchema>
export type SignUpInput = z.infer<typeof signUpSchema>
export type SignInInput = z.infer<typeof signInSchema>
export type UserReportInput = z.infer<typeof userReportSchema>
export type PodFeedbackInput = z.infer<typeof podFeedbackSchema>
