/**
 * Match Summary Generator
 * Creates warm, spiritually-grounded summaries explaining why two people were matched
 */

import {
  CompatibilityProfile,
  ArchetypeAssignment,
  MatchScore,
  UserProfile
} from '../models/types';
import { ARCHETYPE_DEFINITIONS } from '../models/archetypes';

export class MatchSummaryGenerator {
  /**
   * Generate a warm, personalized match summary
   */
  static generateMatchSummary(
    user1Profile: UserProfile,
    user2Profile: UserProfile,
    user1Compat: CompatibilityProfile,
    user2Compat: CompatibilityProfile,
    user1Archetype: ArchetypeAssignment,
    user2Archetype: ArchetypeAssignment,
    matchScore: MatchScore
  ): string {
    const archetype1 = user1Archetype.primaryArchetype;
    const archetype2 = user2Archetype.primaryArchetype;

    // Build the summary components
    const greeting = this.generateGreeting(user1Profile.name, user2Profile.name);
    const whyMatched = this.generateWhyMatched(user1Compat, user2Compat, user1Archetype, user2Archetype, matchScore);
    const whatToExpect = this.generateWhatToExpect(archetype1, archetype2);
    const encouragement = this.generateEncouragement(matchScore.tier);

    return `${greeting}\n\n${whyMatched}\n\n${whatToExpect}\n\n${encouragement}`;
  }

  /**
   * Generate opening greeting
   */
  private static generateGreeting(name1: string, name2: string): string {
    return `## ${name1} & ${name2}\n\nWe're excited to introduce you to each other. This match was prayed over and thoughtfully curated based on your compatibility across faith, values, emotional connection, and life vision.`;
  }

  /**
   * Generate "Why We Matched You" section
   */
  private static generateWhyMatched(
    p1: CompatibilityProfile,
    p2: CompatibilityProfile,
    a1: ArchetypeAssignment,
    a2: ArchetypeAssignment,
    score: MatchScore
  ): string {
    const archetype1 = a1.primaryArchetype;
    const archetype2 = a2.primaryArchetype;

    // Get shared values
    const sharedValues = p1.coreValues.filter(v1 =>
      p2.coreValues.some(v2 =>
        v1.toLowerCase().includes(v2.toLowerCase()) ||
        v2.toLowerCase().includes(v1.toLowerCase())
      )
    ).slice(0, 3);

    let why = `### Why We Matched You\n\n`;

    // Archetype pairing
    const archetype1Def = ARCHETYPE_DEFINITIONS[archetype1];
    const archetype2Def = ARCHETYPE_DEFINITIONS[archetype2];

    why += `**${archetype1} meets ${archetype2}:** `;

    if (score.archetypeCompatibility === 'Ideal') {
      why += `This is a beautiful complementary pairing. ${archetype1Def.loveStrengths[0]!}, while ${archetype2} ${archetype2Def.loveStrengths[0]!.toLowerCase()}. `;
    } else if (score.archetypeCompatibility === 'Compatible') {
      why += `Your ${archetype1} and ${archetype2} energies can create healthy balance and growth. `;
    } else {
      why += `While your archetypes approach life differently, this offers opportunity for growth and expanded perspective. `;
    }

    // Spiritual alignment
    if (score.spiritualAlignment >= 12) {
      why += `You share a deep commitment to spiritual growth—both prioritizing prayer, Scripture, and faith community in meaningful ways. `;
    } else if (score.spiritualAlignment >= 9) {
      why += `Your spiritual rhythms align well, creating space for mutual encouragement in faith. `;
    }

    // Shared values
    if (sharedValues.length >= 2) {
      why += `\n\n**Shared Values:** You both deeply value ${sharedValues.join(', ')}—creating a strong foundation for partnership. `;
    }

    // Emotional compatibility
    if (score.emotionalCompatibility >= 15) {
      why += `Your emotional styles complement each other beautifully, with both ${p1.loveLanguage} and ${p2.loveLanguage} creating pathways for deep connection. `;
    }

    // Purpose alignment
    if (score.purposeAndValues >= 15) {
      why += `There's meaningful alignment in how you see your calling and what you want to build in life. `;
    }

    return why.trim();
  }

  /**
   * Generate "What to Expect in Your Pods" section
   */
  private static generateWhatToExpect(a1: string, a2: string): string {
    return `### What to Expect in Your Pods\n\nYou'll meet for 5 guided video conversations (pods) over the coming weeks. Each session will include thoughtful prompts designed specifically for your ${a1}-${a2} dynamic.\n\nThese aren't interviews—they're sacred spaces for genuine connection. Go at your own pace. Be curious. Ask follow-up questions. And most importantly, be yourself.\n\nAfter your pods, you'll each have the chance to share whether you'd like to continue getting to know each other.`;
  }

  /**
   * Generate closing encouragement
   */
  private static generateEncouragement(tier: string): string {
    let encouragement = `### A Word of Encouragement\n\n`;

    if (tier === 'Soulmate Signal') {
      encouragement += `This match is rare and special. The alignment you share across faith, purpose, and heart is something we don't see often. Approach this with prayerful expectation—God may be doing something beautiful here.\n\nTrust the process. Stay open. And remember: compatibility is a strong start, but genuine love is built through consistent presence, grace, and choosing each other daily.`;
    } else if (tier === 'Highly Recommended') {
      encouragement += `We believe there's real potential here. You're aligned in ways that matter deeply—and where there are differences, they're the kind that can sharpen and grow you both.\n\nStay curious. Be patient. And trust that God's timing is perfect.`;
    } else if (tier === 'Strong Compatibility') {
      encouragement += `This is a solid match with room to grow into something meaningful. You have enough in common to build on, and enough difference to keep things interesting.\n\nGive it a fair chance. Show up authentically. And see where the conversation leads.`;
    } else {
      encouragement += `Every relationship is a journey of discovery. This match may surprise you—sometimes the best connections unfold in unexpected ways.\n\nBe open. Be honest. And trust that even if this isn't "the one," it's part of your story.`;
    }

    encouragement += `\n\n*May the Lord guide your steps and guard your heart.*`;

    return encouragement;
  }

  /**
   * Generate short 2-3 sentence summary (for notifications/emails)
   */
  static generateShortSummary(
    name1: string,
    name2: string,
    archetype1: string,
    archetype2: string,
    score: number
  ): string {
    const tier = score >= 90 ? 'exceptional' :
                 score >= 80 ? 'strong' :
                 score >= 70 ? 'meaningful' :
                 'promising';

    return `${name1}, meet ${name2}—a ${archetype2} who shares your heart for faith and purpose. This is a ${tier} match based on your compatibility across spiritual alignment, values, and emotional connection. Your first pod is ready to be scheduled.`;
  }
}
