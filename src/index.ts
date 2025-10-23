/**
 * MatchPods - Spiritually Intelligent Matchmaking Platform
 * Main exports
 */

// Models and Types
export * from './models/types';
export * from './models/archetypes';

// Services
export { ArchetypeService } from './services/archetype-service';
export { SoulMatchEngine } from './services/soulmatch-engine';
export { PromptGenerator } from './services/prompt-generator';
export { MatchSummaryGenerator } from './services/match-summary';
export { FeedbackInterpreter, FeedbackSentiment } from './services/feedback-interpreter';
export { SafetyMonitor } from './services/safety-monitor';

// Database
export { supabase, getSupabaseAdmin, getAuthenticatedUserId, isAuthenticated } from './config/supabase';
export {
  UserRepository,
  CompatibilityProfileRepository,
  ArchetypeAssignmentRepository,
  MatchRepository,
  PodSessionRepository,
  PodFeedbackRepository,
  SafetyCheckRepository
} from './database/repositories';

// Questionnaires
export { COMPATIBILITY_QUESTIONNAIRE, getQuestionsBySection, getSections } from './questionnaires/compatibility-questionnaire';
