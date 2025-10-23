/**
 * MatchPods Example Usage
 * Demonstrates the complete flow from onboarding to matching to pod sessions
 */

import {
  UserProfile,
  CompatibilityProfile,
  Gender,
  Denomination,
  LoveLanguage,
  AttachmentStyle,
  LifeStage,
  PodFeedback
} from './models/types';

import { ArchetypeService } from './services/archetype-service';
import { SoulMatchEngine } from './services/soulmatch-engine';
import { PromptGenerator } from './services/prompt-generator';
import { MatchSummaryGenerator } from './services/match-summary';
import { FeedbackInterpreter } from './services/feedback-interpreter';
import { SafetyMonitor } from './services/safety-monitor';

// ============================================================================
// EXAMPLE: Complete MatchPods Flow
// ============================================================================

export function demonstrateMatchPodsFlow() {
  console.log('🙏 MatchPods - Spiritually Intelligent Matchmaking Demo\n');

  // ========================================================================
  // STEP 1: Create User Profiles
  // ========================================================================
  console.log('STEP 1: Creating user profiles...\n');

  const sarah: UserProfile = {
    id: 'user_001',
    name: 'Sarah',
    email: 'sarah@example.com',
    age: 29,
    gender: Gender.FEMALE,
    location: { city: 'London', country: 'UK' },
    denomination: Denomination.EVANGELICAL,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const david: UserProfile = {
    id: 'user_002',
    name: 'David',
    email: 'david@example.com',
    age: 32,
    gender: Gender.MALE,
    location: { city: 'London', country: 'UK' },
    denomination: Denomination.EVANGELICAL,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  console.log(`✓ Created profiles for ${sarah.name} and ${david.name}\n`);

  // ========================================================================
  // STEP 2: Create Compatibility Profiles (from questionnaire responses)
  // ========================================================================
  console.log('STEP 2: Building compatibility profiles...\n');

  const sarahCompat: CompatibilityProfile = {
    userId: sarah.id,
    churchAttendance: 'Weekly',
    prayerFrequency: 'Daily',
    bibleStudy: 'Weekly',
    spiritualGrowthPriority: 9,
    faithInRelationship: 'I want faith to be the foundation of everything we build together.',
    coreValues: ['Faith', 'Family', 'Growth', 'Service'],
    lifePurpose: 'To use my gifts in education to make a lasting impact on young people and help them discover their God-given potential.',
    careAboutMost: 'Creating spaces where people feel seen, valued, and equipped to grow.',
    loveLanguage: LoveLanguage.QUALITY_TIME,
    attachmentStyle: AttachmentStyle.SECURE,
    conflictResolution: 'Direct',
    emotionalExpression: 'Moderately Open',
    lifeStage: LifeStage.ESTABLISHED_CAREER,
    socialEnergy: 'Balanced',
    idealWeekend: 'A mix of coffee with close friends, a long walk, Sunday service, and time to read or journal.',
    fitnessImportance: 7,
    communicationStyle: 'Feeler',
    humorStyle: 'Playful',
    intellectualConnection: 8,
    physicalAttractionImportance: 7,
    dealbreakers: ['Different views on having children', 'Unwillingness to attend church together'],
    relationshipGoals: 'I want a partnership rooted in faith where we encourage each other, serve together, and build a family that honors God.',
    growthAreas: 'Learning to rest and not always be "on." Also working on healthy boundaries.',
    idealPartner: 'Someone who is steady, kind, and passionate about their faith. Someone who can dream with me but also ground me when I need it.',
    emotionalNeeds: 'I need someone who listens well, values quality time, and can handle honest conversations without shutting down.'
  };

  const davidCompat: CompatibilityProfile = {
    userId: david.id,
    churchAttendance: 'Weekly',
    prayerFrequency: 'Daily',
    bibleStudy: 'Daily',
    spiritualGrowthPriority: 9,
    faithInRelationship: 'Faith isn\'t just a part of the relationship—it\'s the center. I want to pray together, serve together, and point each other toward Jesus.',
    coreValues: ['Faith', 'Integrity', 'Family', 'Stewardship'],
    lifePurpose: 'To be a faithful steward of what God has entrusted to me—in work, relationships, and community.',
    careAboutMost: 'Building things that last and investing in people in meaningful ways.',
    loveLanguage: LoveLanguage.ACTS_OF_SERVICE,
    attachmentStyle: AttachmentStyle.SECURE,
    conflictResolution: 'Reflective',
    emotionalExpression: 'Moderately Open',
    lifeStage: LifeStage.ESTABLISHED_CAREER,
    socialEnergy: 'Selective',
    idealWeekend: 'Church, a project around the house, quality time with someone I care about, and a good book or hike.',
    fitnessImportance: 8,
    communicationStyle: 'Doer',
    humorStyle: 'Dry',
    intellectualConnection: 7,
    physicalAttractionImportance: 6,
    dealbreakers: ['Different views on having children', 'Lack of emotional availability'],
    relationshipGoals: 'A partnership built on trust, faith, and mutual respect. I want to build a home and a life that reflects Christ.',
    growthAreas: 'I can be too focused on tasks and need to remember to slow down and be present emotionally.',
    idealPartner: 'Someone who is grounded in their faith, emotionally healthy, and ready to build something meaningful together.',
    emotionalNeeds: 'I need someone who is patient with me as I process things, and who values both doing things together and deep conversation.'
  };

  console.log(`✓ Compatibility profiles complete\n`);

  // ========================================================================
  // STEP 3: Assign Archetypes
  // ========================================================================
  console.log('STEP 3: Assigning archetypes...\n');

  const sarahArchetype = ArchetypeService.assignArchetypes(sarahCompat);
  const davidArchetype = ArchetypeService.assignArchetypes(davidCompat);

  console.log(`Sarah's Archetype: ${sarahArchetype.primaryArchetype} (Secondary: ${sarahArchetype.secondaryArchetype})`);
  console.log(`Confidence: ${sarahArchetype.confidence}%\n`);

  console.log(`David's Archetype: ${davidArchetype.primaryArchetype} (Secondary: ${davidArchetype.secondaryArchetype})`);
  console.log(`Confidence: ${davidArchetype.confidence}%\n`);

  // ========================================================================
  // STEP 4: Calculate Match Score
  // ========================================================================
  console.log('STEP 4: Calculating match score...\n');

  const matchScore = SoulMatchEngine.calculateMatchScore(
    sarahCompat,
    davidCompat,
    sarahArchetype,
    davidArchetype
  );

  console.log(`Match Score: ${matchScore.totalScore}/100 (${matchScore.tier})`);
  console.log(`  - Spiritual Alignment: ${matchScore.spiritualAlignment}/15`);
  console.log(`  - Purpose & Values: ${matchScore.purposeAndValues}/20`);
  console.log(`  - Emotional Compatibility: ${matchScore.emotionalCompatibility}/20`);
  console.log(`  - Lifestyle Fit: ${matchScore.lifestyleFit}/15`);
  console.log(`  - Chemistry & Communication: ${matchScore.chemistryAndCommunication}/15`);
  console.log(`  - Physical Preferences: ${matchScore.physicalPreferences}/15`);
  console.log(`\nArchetype Compatibility: ${matchScore.archetypeCompatibility}`);
  console.log(`Dealbreaker Conflict: ${matchScore.dealbreakerConflict ? 'Yes ⚠️' : 'No ✓'}\n`);

  // ========================================================================
  // STEP 5: Generate Match Summary
  // ========================================================================
  console.log('STEP 5: Generating match summary...\n');

  const matchSummary = MatchSummaryGenerator.generateMatchSummary(
    sarah,
    david,
    sarahCompat,
    davidCompat,
    sarahArchetype,
    davidArchetype,
    matchScore
  );

  console.log(matchSummary);
  console.log('\n');

  // ========================================================================
  // STEP 6: Generate Pod Prompts
  // ========================================================================
  console.log('STEP 6: Generating pod conversation prompts...\n');

  const pod1Prompts = PromptGenerator.generatePodPrompts(
    1,
    sarahArchetype,
    davidArchetype,
    sarahCompat,
    davidCompat
  );

  console.log(`Pod 1 - ${pod1Prompts.theme}`);
  console.log(`Spiritual Focus: ${pod1Prompts.spiritualFocus}\n`);
  console.log(`Icebreaker: ${pod1Prompts.icebreaker}\n`);
  console.log('Deepening Questions:');
  pod1Prompts.deepeningQuestions.forEach((q, i) => {
    console.log(`  ${i + 1}. ${q}`);
  });
  console.log(`\nReflection: ${pod1Prompts.reflectionPrompt}\n`);

  // ========================================================================
  // STEP 7: Simulate Pod Feedback
  // ========================================================================
  console.log('STEP 7: Analyzing pod feedback...\n');

  const sarahFeedback: PodFeedback = {
    podSessionId: 'pod_001',
    userId: sarah.id,
    rating: 5,
    feltSafe: true,
    connectionLevel: 'Strong',
    wouldContinue: true,
    openFeedback: 'The conversation felt so natural and deep. I appreciated David\'s thoughtfulness and how present he was.',
    submittedAt: new Date()
  };

  const davidFeedback: PodFeedback = {
    podSessionId: 'pod_001',
    userId: david.id,
    rating: 4,
    feltSafe: true,
    connectionLevel: 'Strong',
    wouldContinue: true,
    openFeedback: 'Really enjoyed our conversation. Sarah is thoughtful and it was easy to talk about meaningful things.',
    submittedAt: new Date()
  };

  const feedbackAnalysis = FeedbackInterpreter.analyzePodFeedback(sarahFeedback, davidFeedback);

  console.log(`Feedback Sentiment: ${feedbackAnalysis.sentiment}`);
  console.log(`Summary: ${feedbackAnalysis.summary}`);
  console.log(`Recommendation: ${feedbackAnalysis.recommendation}`);
  console.log(`Should Continue: ${feedbackAnalysis.shouldContinue ? 'Yes ✓' : 'No'}\n`);

  // ========================================================================
  // STEP 8: Safety Monitoring
  // ========================================================================
  console.log('STEP 8: Running safety checks...\n');

  const sarahSafetyCheck = SafetyMonitor.scanContent(
    sarah.id,
    sarahFeedback.openFeedback!
  );

  console.log(`Safety Check for Sarah: ${sarahSafetyCheck.flag}`);
  if (sarahSafetyCheck.reason) {
    console.log(`Reason: ${sarahSafetyCheck.reason}`);
  }

  const davidSafetyCheck = SafetyMonitor.scanContent(
    david.id,
    davidFeedback.openFeedback!
  );

  console.log(`Safety Check for David: ${davidSafetyCheck.flag}`);
  if (davidSafetyCheck.reason) {
    console.log(`Reason: ${davidSafetyCheck.reason}`);
  }

  console.log('\n✨ MatchPods flow complete! ✨\n');
}

// Run the demo if this file is executed directly
if (require.main === module) {
  demonstrateMatchPodsFlow();
}
