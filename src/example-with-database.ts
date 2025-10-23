/**
 * MatchPods Database Example
 * Demonstrates using the actual Supabase database with repositories
 */

import { getSupabaseAdmin } from './config/supabase';
import {
  UserRepository,
  CompatibilityProfileRepository,
  ArchetypeAssignmentRepository,
  MatchRepository
} from './database/repositories';

import { ArchetypeService } from './services/archetype-service';
import { SoulMatchEngine } from './services/soulmatch-engine';
import { PromptGenerator } from './services/prompt-generator';
import { MatchSummaryGenerator } from './services/match-summary';

import {
  Gender,
  Denomination,
  LoveLanguage,
  AttachmentStyle,
  LifeStage
} from './models/types';

// ============================================================================
// EXAMPLE: Create Two Users and Match Them Using Real Database
// ============================================================================

async function demonstrateWithDatabase() {
  console.log('🙏 MatchPods - Database Integration Demo\n');
  console.log('This example creates real users in Supabase and matches them.\n');

  try {
    // First, we need to create auth users via Supabase Admin
    const admin = getSupabaseAdmin();

    // ========================================================================
    // STEP 1: Get or Create Auth Users
    // ========================================================================
    console.log('STEP 1: Getting or creating authenticated users...\n');

    // Try to get existing users first
    const { data: existingUsers } = await admin.auth.admin.listUsers();

    let sarahAuth = existingUsers?.users.find(u => u.email === 'sarah.demo@matchpods.com');
    let davidAuth = existingUsers?.users.find(u => u.email === 'david.demo@matchpods.com');

    // Create Sarah if doesn't exist
    if (!sarahAuth) {
      const { data, error } = await admin.auth.admin.createUser({
        email: 'sarah.demo@matchpods.com',
        password: 'SecurePassword123!',
        email_confirm: true
      });
      if (error) {
        console.error('Failed to create Sarah:', error.message);
        return;
      }
      sarahAuth = data.user;
    }

    // Create David if doesn't exist
    if (!davidAuth) {
      const { data, error } = await admin.auth.admin.createUser({
        email: 'david.demo@matchpods.com',
        password: 'SecurePassword123!',
        email_confirm: true
      });
      if (error) {
        console.error('Failed to create David:', error.message);
        return;
      }
      davidAuth = data.user;
    }

    if (!sarahAuth || !davidAuth) {
      console.error('Failed to get/create users');
      return;
    }

    console.log(`✅ Auth users ready:`);
    console.log(`   Sarah: ${sarahAuth.id}`);
    console.log(`   David: ${davidAuth.id}\n`);

    // ========================================================================
    // STEP 2: Get or Create User Profiles
    // ========================================================================
    console.log('STEP 2: Getting or creating user profiles in database...\n');

    let sarah = await UserRepository.getById(sarahAuth.id);
    if (!sarah) {
      sarah = await UserRepository.create({
        id: sarahAuth.id,
        name: 'Sarah',
        email: 'sarah.demo@matchpods.com',
        age: 29,
        gender: Gender.FEMALE,
        location: { city: 'London', country: 'UK' },
        denomination: Denomination.EVANGELICAL
      });
    }

    let david = await UserRepository.getById(davidAuth.id);
    if (!david) {
      david = await UserRepository.create({
        id: davidAuth.id,
        name: 'David',
        email: 'david.demo@matchpods.com',
        age: 32,
        gender: Gender.MALE,
        location: { city: 'London', country: 'UK' },
        denomination: Denomination.EVANGELICAL
      });
    }

    if (!sarah || !david) {
      console.error('Failed to get/create user profiles');
      return;
    }

    console.log(`✅ Profiles ready for ${sarah.name} and ${david.name}\n`);

    // ========================================================================
    // STEP 3: Get or Create Compatibility Profiles
    // ========================================================================
    console.log('STEP 3: Getting or creating compatibility profiles...\n');

    let sarahCompat = await CompatibilityProfileRepository.getByUserId(sarah.id);
    if (!sarahCompat) {
      sarahCompat = await CompatibilityProfileRepository.create({
      userId: sarah.id,
      churchAttendance: 'Weekly',
      prayerFrequency: 'Daily',
      bibleStudy: 'Weekly',
      spiritualGrowthPriority: 9,
      faithInRelationship: 'I want faith to be the foundation of everything we build together.',
      coreValues: ['Faith', 'Family', 'Growth', 'Service'],
      lifePurpose: 'To use my gifts in education to make a lasting impact on young people.',
      careAboutMost: 'Creating spaces where people feel seen and valued.',
      loveLanguage: LoveLanguage.QUALITY_TIME,
      attachmentStyle: AttachmentStyle.SECURE,
      conflictResolution: 'Direct',
      emotionalExpression: 'Moderately Open',
      emotionalNeeds: 'I need someone who listens well and values quality time.',
      lifeStage: LifeStage.ESTABLISHED_CAREER,
      socialEnergy: 'Balanced',
      idealWeekend: 'Coffee with friends, a long walk, Sunday service, and time to read.',
      fitnessImportance: 7,
      communicationStyle: 'Feeler',
      humorStyle: 'Playful',
      intellectualConnection: 8,
      physicalAttractionImportance: 7,
      dealbreakers: ['Different views on having children'],
      relationshipGoals: 'A partnership rooted in faith where we encourage each other.',
      growthAreas: 'Learning to rest and set healthy boundaries.',
      idealPartner: 'Someone who is steady, kind, and passionate about their faith.'
      });
    }

    let davidCompat = await CompatibilityProfileRepository.getByUserId(david.id);
    if (!davidCompat) {
      davidCompat = await CompatibilityProfileRepository.create({
      userId: david.id,
      churchAttendance: 'Weekly',
      prayerFrequency: 'Daily',
      bibleStudy: 'Daily',
      spiritualGrowthPriority: 9,
      faithInRelationship: 'Faith isn\'t just a part of the relationship—it\'s the center.',
      coreValues: ['Faith', 'Integrity', 'Family', 'Stewardship'],
      lifePurpose: 'To be a faithful steward of what God has entrusted to me.',
      careAboutMost: 'Building things that last and investing in people meaningfully.',
      loveLanguage: LoveLanguage.ACTS_OF_SERVICE,
      attachmentStyle: AttachmentStyle.SECURE,
      conflictResolution: 'Reflective',
      emotionalExpression: 'Moderately Open',
      emotionalNeeds: 'I need someone patient who values both doing things together and deep conversation.',
      lifeStage: LifeStage.ESTABLISHED_CAREER,
      socialEnergy: 'Selective',
      idealWeekend: 'Church, a project around the house, quality time, and a good book.',
      fitnessImportance: 8,
      communicationStyle: 'Doer',
      humorStyle: 'Dry',
      intellectualConnection: 7,
      physicalAttractionImportance: 6,
      dealbreakers: ['Different views on having children'],
      relationshipGoals: 'A partnership built on trust, faith, and mutual respect.',
      growthAreas: 'Remembering to slow down and be emotionally present.',
      idealPartner: 'Someone grounded in their faith and ready to build something meaningful.'
      });
    }

    if (!sarahCompat || !davidCompat) {
      console.error('Failed to get/create compatibility profiles');
      return;
    }

    console.log('✅ Compatibility profiles ready\n');

    // ========================================================================
    // STEP 4: Assign Archetypes (System Operation)
    // ========================================================================
    console.log('STEP 4: Assigning archetypes...\n');

    const sarahArchetype = ArchetypeService.assignArchetypes(sarahCompat);
    const davidArchetype = ArchetypeService.assignArchetypes(davidCompat);

    // Save to database
    await ArchetypeAssignmentRepository.create(sarahArchetype);
    await ArchetypeAssignmentRepository.create(davidArchetype);

    console.log(`Sarah: ${sarahArchetype.primaryArchetype} (Secondary: ${sarahArchetype.secondaryArchetype})`);
    console.log(`David: ${davidArchetype.primaryArchetype} (Secondary: ${davidArchetype.secondaryArchetype})\n`);

    // ========================================================================
    // STEP 5: Calculate Match Score
    // ========================================================================
    console.log('STEP 5: Calculating match score...\n');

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
    console.log(`  - Physical Preferences: ${matchScore.physicalPreferences}/15\n`);

    // ========================================================================
    // STEP 6: Create Match in Database
    // ========================================================================
    console.log('STEP 6: Creating match in database...\n');

    const matchData = await MatchRepository.create({
      user1Id: sarah.id,
      user2Id: david.id,
      score: matchScore
    });

    if (!matchData) {
      console.error('Failed to create match');
      return;
    }

    console.log(`✅ Match created with ID: ${matchData.match.id}\n`);

    // ========================================================================
    // STEP 7: Generate Match Summary
    // ========================================================================
    console.log('STEP 7: Generating match summary...\n');

    const summary = MatchSummaryGenerator.generateMatchSummary(
      sarah,
      david,
      sarahCompat,
      davidCompat,
      sarahArchetype,
      davidArchetype,
      matchScore
    );

    console.log(summary);
    console.log('\n');

    // ========================================================================
    // STEP 8: Generate Pod Prompts
    // ========================================================================
    console.log('STEP 8: Generating pod prompts (first pod)...\n');

    const pod1Prompts = PromptGenerator.generatePodPrompts(
      1,
      sarahArchetype,
      davidArchetype,
      sarahCompat,
      davidCompat
    );

    console.log(`Pod 1: ${pod1Prompts.theme}`);
    console.log(`Spiritual Focus: ${pod1Prompts.spiritualFocus}\n`);
    console.log(`Icebreaker: ${pod1Prompts.icebreaker}\n`);
    console.log('First 2 deepening questions:');
    console.log(`  1. ${pod1Prompts.deepeningQuestions[0]}`);
    console.log(`  2. ${pod1Prompts.deepeningQuestions[1]}\n`);

    // ========================================================================
    // CLEANUP (Optional - for demo purposes)
    // ========================================================================
    console.log('═══════════════════════════════════════════');
    console.log('✨ Database Integration Demo Complete!');
    console.log('═══════════════════════════════════════════\n');
    console.log('Data saved to Supabase:');
    console.log(`  - 2 users (${sarah.name}, ${david.name})`);
    console.log(`  - 2 compatibility profiles`);
    console.log(`  - 2 archetype assignments`);
    console.log(`  - 1 match with score`);
    console.log('\nView in Supabase Dashboard → Table Editor\n');

    console.log('⚠️  Demo users created:');
    console.log('  sarah.demo@matchpods.com / SecurePassword123!');
    console.log('  david.demo@matchpods.com / SecurePassword123!\n');

  } catch (error: any) {
    console.error('\n❌ Error:', error.message);
    console.error('\nMake sure:');
    console.error('  1. Database migrations have been run');
    console.error('  2. SUPABASE_SERVICE_ROLE_KEY is set in .env');
    console.error('  3. Your Supabase project is active\n');
  }
}

// Run if executed directly
if (require.main === module) {
  demonstrateWithDatabase();
}

export { demonstrateWithDatabase };
