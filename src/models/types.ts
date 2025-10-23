/**
 * MatchPods Core Type Definitions
 * Spiritually intelligent matchmaking platform for Christian singles
 */

// ============================================================================
// ENUMS
// ============================================================================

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

export enum Gender {
  MALE = 'Male',
  FEMALE = 'Female',
  OTHER = 'Other'
}

export enum Denomination {
  CATHOLIC = 'Catholic',
  PROTESTANT = 'Protestant',
  EVANGELICAL = 'Evangelical',
  PENTECOSTAL = 'Pentecostal',
  ORTHODOX = 'Orthodox',
  NON_DENOMINATIONAL = 'Non-Denominational',
  OTHER = 'Other'
}

export enum LoveLanguage {
  WORDS_OF_AFFIRMATION = 'Words of Affirmation',
  QUALITY_TIME = 'Quality Time',
  RECEIVING_GIFTS = 'Receiving Gifts',
  ACTS_OF_SERVICE = 'Acts of Service',
  PHYSICAL_TOUCH = 'Physical Touch'
}

export enum AttachmentStyle {
  SECURE = 'Secure',
  ANXIOUS = 'Anxious',
  AVOIDANT = 'Avoidant',
  FEARFUL_AVOIDANT = 'Fearful-Avoidant'
}

export enum LifeStage {
  EARLY_CAREER = 'Early Career',
  ESTABLISHED_CAREER = 'Established Career',
  ENTREPRENEURIAL = 'Entrepreneurial',
  TRANSITIONING = 'Transitioning',
  SABBATICAL = 'Sabbatical'
}

export enum PodStatus {
  SCHEDULED = 'Scheduled',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
  NO_SHOW = 'No Show'
}

export enum MatchTier {
  WORTH_EXPLORING = 'Worth Exploring',      // 60+
  STRONG_COMPATIBILITY = 'Strong Compatibility', // 70+
  HIGHLY_RECOMMENDED = 'Highly Recommended',     // 80+
  SOULMATE_SIGNAL = 'Soulmate Signal'           // 90+
}

export enum SafetyFlag {
  SAFE = 'Safe',
  REVIEW = 'Review'
}

// ============================================================================
// CORE INTERFACES
// ============================================================================

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: Gender;
  location: {
    city: string;
    country: string;
  };
  denomination: Denomination;
  createdAt: Date;
  updatedAt: Date;
}

export interface CompatibilityProfile {
  userId: string;

  // Spiritual Life
  churchAttendance: 'Weekly' | 'Monthly' | 'Occasionally' | 'Rarely';
  prayerFrequency: 'Multiple times daily' | 'Daily' | 'Weekly' | 'Occasionally';
  bibleStudy: 'Daily' | 'Weekly' | 'Monthly' | 'Rarely';
  spiritualGrowthPriority: number; // 1-10
  faithInRelationship: string; // Open-ended

  // Core Values
  coreValues: string[]; // e.g., ['Family', 'Service', 'Growth', 'Adventure']
  lifePurpose: string;
  careAboutMost: string;

  // Emotional Compatibility
  loveLanguage: LoveLanguage;
  attachmentStyle: AttachmentStyle;
  conflictResolution: 'Direct' | 'Reflective' | 'Avoidant' | 'Mediator-seeking';
  emotionalExpression: 'Very Open' | 'Moderately Open' | 'Reserved' | 'Private';
  emotionalNeeds?: string;

  // Lifestyle
  lifeStage: LifeStage;
  socialEnergy: 'Highly Social' | 'Balanced' | 'Introverted' | 'Selective';
  idealWeekend: string;
  fitnessImportance: number; // 1-10

  // Communication & Chemistry
  communicationStyle: 'Thinker' | 'Feeler' | 'Doer' | 'Visionary';
  humorStyle: 'Witty' | 'Playful' | 'Dry' | 'Slapstick' | 'Sincere';
  intellectualConnection: number; // 1-10 importance

  // Physical Preferences
  heightPreference?: { min: number; max: number };
  physicalAttractionImportance: number; // 1-10

  // Dealbreakers
  dealbreakers: string[];

  // Open-ended
  relationshipGoals: string;
  growthAreas: string;
  idealPartner: string;

  completedAt?: Date;
}

export interface ArchetypeAssignment {
  userId: string;
  primaryArchetype: Archetype;
  secondaryArchetype: Archetype;
  traits: {
    archetype: Archetype;
    coreTraits: string[];
    loveStrengths: string[];
    growthEdges: string[];
  }[];
  confidence: number; // 0-100
  assignedAt: Date;
}

export interface MatchingPersona {
  userId: string;
  archetypeAssignment: ArchetypeAssignment;
  emotionalBlueprint: {
    attachmentStyle: AttachmentStyle;
    loveLanguage: LoveLanguage;
    emotionalExpression: string;
    conflictStyle: string;
  };
  lifestyleContext: {
    lifeStage: LifeStage;
    socialEnergy: string;
    spiritualRhythm: string;
  };
  narrative: string; // e.g., "Purpose-driven Visionary seeking deep spiritual partnership"
  createdAt: Date;
}

export interface MatchScore {
  user1Id: string;
  user2Id: string;

  // Pillar Scores (out of max points)
  spiritualAlignment: number;      // /15
  purposeAndValues: number;        // /20
  emotionalCompatibility: number;  // /20
  lifestyleFit: number;           // /15
  chemistryAndCommunication: number; // /15
  physicalPreferences: number;     // /15

  // Total & Tier
  totalScore: number;              // /100
  tier: MatchTier;

  // Metadata
  dealbreakerConflict: boolean;
  archetypeCompatibility: 'Ideal' | 'Compatible' | 'Caution';
  matchRationale: string;

  calculatedAt: Date;
}

export interface PodSession {
  id: string;
  matchId: string;
  user1Id: string;
  user2Id: string;
  podNumber: number; // 1-5

  scheduledAt?: Date;
  calComEventId?: string;
  liveKitRoomName?: string;

  status: PodStatus;
  conversationPrompts: string[];

  completedAt?: Date;
}

export interface PodFeedback {
  podSessionId: string;
  userId: string;

  rating: number; // 1-5
  feltSafe: boolean;
  connectionLevel: 'Strong' | 'Moderate' | 'Weak' | 'None';
  wouldContinue: boolean;

  openFeedback?: string;

  safetyFlag?: SafetyFlag;
  safetyReason?: string;

  submittedAt: Date;
}

export interface Match {
  id: string;
  user1Id: string;
  user2Id: string;

  matchScore: MatchScore;

  status: 'Pending' | 'Active' | 'Completed' | 'Declined';
  mutualInterest: boolean;

  pods: PodSession[];

  createdAt: Date;
  revealedAt?: Date;
}

// ============================================================================
// ARCHETYPE DEFINITIONS
// ============================================================================

export interface ArchetypeDefinition {
  name: Archetype;
  description: string;
  coreTraits: string[];
  loveStrengths: string[];
  growthEdges: string[];
  idealMatches: Archetype[];
  cautionMatches: Archetype[];
  identifyingQuestions: {
    question: string;
    indicativeAnswer: string;
  }[];
}

// ============================================================================
// PROMPT & CONVERSATION
// ============================================================================

export interface ConversationPrompt {
  podNumber: number;
  archetypePair: [Archetype, Archetype];
  prompts: string[];
  theme: string;
  spiritualFocus: string;
}

// ============================================================================
// SAFETY & MODERATION
// ============================================================================

export interface SafetyCheck {
  userId: string;
  content: string;
  flag: SafetyFlag;
  reason?: string;
  reviewedAt: Date;
}
