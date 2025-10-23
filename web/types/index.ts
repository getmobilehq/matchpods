/**
 * Shared type definitions for the MatchPods frontend
 * These mirror the backend types from the main project
 */

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export enum Denomination {
  CATHOLIC = 'Catholic',
  ORTHODOX = 'Orthodox',
  PROTESTANT = 'Protestant',
  EVANGELICAL = 'Evangelical',
  PENTECOSTAL = 'Pentecostal',
  NON_DENOMINATIONAL = 'Non-denominational',
  OTHER = 'Other'
}

export enum LoveLanguage {
  WORDS_OF_AFFIRMATION = 'Words of Affirmation',
  QUALITY_TIME = 'Quality Time',
  ACTS_OF_SERVICE = 'Acts of Service',
  PHYSICAL_TOUCH = 'Physical Touch',
  RECEIVING_GIFTS = 'Receiving Gifts'
}

export enum AttachmentStyle {
  SECURE = 'Secure',
  ANXIOUS = 'Anxious',
  AVOIDANT = 'Avoidant',
  FEARFUL_AVOIDANT = 'Fearful-Avoidant'
}

export enum LifeStage {
  STUDENT = 'Student',
  EARLY_CAREER = 'Early Career',
  ESTABLISHED_CAREER = 'Established Career',
  CAREER_TRANSITION = 'Career Transition',
  ENTREPRENEUR = 'Entrepreneur',
  RETIRED = 'Retired'
}

export enum Archetype {
  VISIONARY = 'Visionary',
  NURTURER = 'Nurturer',
  ANCHOR = 'Anchor',
  FLAME = 'Flame',
  ENCOURAGER = 'Encourager',
  SAGE = 'Sage',
  BUILDER = 'Builder',
  HEALER = 'Healer'
}

export enum MatchTier {
  WORTH_EXPLORING = 'Worth Exploring',
  STRONG_COMPATIBILITY = 'Strong Compatibility',
  HIGHLY_RECOMMENDED = 'Highly Recommended',
  SOULMATE_SIGNAL = 'Soulmate Signal'
}

export interface Location {
  city: string
  country: string
  state?: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  age: number
  gender: Gender
  location: Location
  denomination: Denomination
  bio?: string
  profileImage?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface CompatibilityProfile {
  id?: string
  userId: string

  // Spiritual Life
  churchAttendance: 'Weekly' | 'Monthly' | 'Occasionally' | 'Rarely'
  prayerFrequency: 'Multiple times daily' | 'Daily' | 'Weekly' | 'Occasionally'
  bibleStudy: 'Daily' | 'Weekly' | 'Monthly' | 'Occasionally'
  spiritualGrowthPriority: number // 1-10
  faithInRelationship: string

  // Core Values & Purpose
  coreValues: string[]
  lifePurpose: string
  careAboutMost: string

  // Emotional Compatibility
  loveLanguage: LoveLanguage
  attachmentStyle: AttachmentStyle
  conflictResolution: 'Direct' | 'Reflective' | 'Avoidant'
  emotionalExpression: 'Very Open' | 'Moderately Open' | 'Reserved'
  emotionalNeeds: string

  // Lifestyle
  lifeStage: LifeStage
  socialEnergy: 'High' | 'Balanced' | 'Selective'
  idealWeekend: string
  fitnessImportance: number // 1-10

  // Chemistry & Communication
  communicationStyle: 'Thinker' | 'Feeler' | 'Doer'
  humorStyle: 'Playful' | 'Sarcastic' | 'Dry' | 'Wholesome'
  intellectualConnection: number // 1-10
  physicalAttractionImportance: number // 1-10

  // Dealbreakers & Goals
  dealbreakers: string[]
  relationshipGoals: string
  growthAreas: string
  idealPartner: string

  createdAt?: Date
  updatedAt?: Date
}

export interface ArchetypeAssignment {
  id?: string
  userId: string
  primaryArchetype: Archetype
  secondaryArchetype: Archetype
  confidence: number
  assignedAt?: Date
}

export interface MatchScore {
  spiritualAlignment: number // /15
  purposeAndValues: number // /20
  emotionalCompatibility: number // /20
  lifestyleFit: number // /15
  chemistryAndCommunication: number // /15
  physicalPreferences: number // /15
  totalScore: number // /100
  tier: MatchTier
  strengths: string[]
  growthAreas: string[]
}

export interface Match {
  id: string
  user1Id: string
  user2Id: string
  matchScore: MatchScore
  status: 'active' | 'accepted' | 'declined' | 'completed'
  createdAt: Date
  user1Profile?: UserProfile
  user2Profile?: UserProfile
}

export interface PodPrompts {
  theme: string
  spiritualFocus: string
  icebreaker: string
  deepeningQuestions: string[]
  reflectionPrompt: string
  closingPrayer: string
}

export interface PodSession {
  id: string
  matchId: string
  podNumber: number // 1-5
  scheduledAt?: Date
  completedAt?: Date
  prompts: PodPrompts
  status: 'pending' | 'scheduled' | 'completed' | 'skipped'
}
