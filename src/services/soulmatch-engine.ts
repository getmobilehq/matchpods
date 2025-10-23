/**
 * SoulMatch Engine
 * Scoring algorithm for matching Christian singles across 6 compatibility pillars
 */

import {
  CompatibilityProfile,
  ArchetypeAssignment,
  MatchScore,
  MatchTier
} from '../models/types';
import { ARCHETYPE_COMPATIBILITY_BONUS } from '../models/archetypes';

export class SoulMatchEngine {
  /**
   * Calculate match score between two users
   */
  static calculateMatchScore(
    user1Profile: CompatibilityProfile,
    user2Profile: CompatibilityProfile,
    user1Archetype: ArchetypeAssignment,
    user2Archetype: ArchetypeAssignment
  ): MatchScore {
    // Check dealbreakers first
    const dealbreakerConflict = this.checkDealbreakers(user1Profile, user2Profile);

    // Calculate each pillar score
    const spiritualAlignment = this.scoreSpiritualAlignment(user1Profile, user2Profile);
    const purposeAndValues = this.scorePurposeAndValues(user1Profile, user2Profile);
    const emotionalCompatibility = this.scoreEmotionalCompatibility(user1Profile, user2Profile);
    const lifestyleFit = this.scoreLifestyleFit(user1Profile, user2Profile);
    const chemistryAndCommunication = this.scoreChemistryAndCommunication(user1Profile, user2Profile);
    const physicalPreferences = this.scorePhysicalPreferences(user1Profile, user2Profile);

    // Calculate total
    let totalScore =
      spiritualAlignment +
      purposeAndValues +
      emotionalCompatibility +
      lifestyleFit +
      chemistryAndCommunication +
      physicalPreferences;

    // Apply archetype compatibility bonus/penalty
    const archetypeBonus = ARCHETYPE_COMPATIBILITY_BONUS[user1Archetype.primaryArchetype][user2Archetype.primaryArchetype];
    totalScore += archetypeBonus;

    // Ensure score stays within 0-100
    totalScore = Math.max(0, Math.min(100, totalScore));

    // Determine tier
    const tier = this.determineTier(totalScore);

    // Archetype compatibility rating
    const archetypeCompatibility = archetypeBonus >= 5 ? 'Ideal' :
                                    archetypeBonus >= 0 ? 'Compatible' :
                                    'Caution';

    // Generate match rationale
    const matchRationale = this.generateMatchRationale(
      user1Profile,
      user2Profile,
      user1Archetype,
      user2Archetype,
      totalScore
    );

    return {
      user1Id: user1Profile.userId,
      user2Id: user2Profile.userId,
      spiritualAlignment,
      purposeAndValues,
      emotionalCompatibility,
      lifestyleFit,
      chemistryAndCommunication,
      physicalPreferences,
      totalScore,
      tier,
      dealbreakerConflict,
      archetypeCompatibility,
      matchRationale,
      calculatedAt: new Date()
    };
  }

  // =========================================================================
  // PILLAR 1: Spiritual Alignment (15 points)
  // =========================================================================
  private static scoreSpiritualAlignment(p1: CompatibilityProfile, p2: CompatibilityProfile): number {
    let score = 0;

    // Church attendance alignment (4 pts)
    if (p1.churchAttendance === p2.churchAttendance) score += 4;
    else if (this.isSimilar(p1.churchAttendance, p2.churchAttendance, ['Weekly', 'Monthly'])) score += 3;
    else if (this.isSimilar(p1.churchAttendance, p2.churchAttendance, ['Monthly', 'Occasionally'])) score += 2;
    else score += 1;

    // Prayer frequency alignment (4 pts)
    if (p1.prayerFrequency === p2.prayerFrequency) score += 4;
    else if (this.isSimilar(p1.prayerFrequency, p2.prayerFrequency, ['Multiple times daily', 'Daily'])) score += 3;
    else if (this.isSimilar(p1.prayerFrequency, p2.prayerFrequency, ['Daily', 'Weekly'])) score += 2;
    else score += 1;

    // Bible study alignment (3 pts)
    if (p1.bibleStudy === p2.bibleStudy) score += 3;
    else if (this.isSimilar(p1.bibleStudy, p2.bibleStudy, ['Daily', 'Weekly'])) score += 2;
    else score += 1;

    // Spiritual growth priority alignment (4 pts)
    const growthDiff = Math.abs(p1.spiritualGrowthPriority - p2.spiritualGrowthPriority);
    if (growthDiff <= 1) score += 4;
    else if (growthDiff <= 2) score += 3;
    else if (growthDiff <= 3) score += 2;
    else score += 1;

    return score;
  }

  // =========================================================================
  // PILLAR 2: Purpose & Core Values (20 points)
  // =========================================================================
  private static scorePurposeAndValues(p1: CompatibilityProfile, p2: CompatibilityProfile): number {
    let score = 0;

    // Core values overlap (10 pts)
    const commonValues = this.countCommonElements(p1.coreValues, p2.coreValues);
    if (commonValues >= 3) score += 10;
    else if (commonValues === 2) score += 7;
    else if (commonValues === 1) score += 4;
    else score += 2;

    // Life purpose alignment (5 pts) - semantic similarity
    const purposeAlignment = this.semanticSimilarity(p1.lifePurpose, p2.lifePurpose);
    score += Math.round(purposeAlignment * 5);

    // What they care about (5 pts)
    const careAlignment = this.semanticSimilarity(p1.careAboutMost, p2.careAboutMost);
    score += Math.round(careAlignment * 5);

    return score;
  }

  // =========================================================================
  // PILLAR 3: Emotional Compatibility (20 points)
  // =========================================================================
  private static scoreEmotionalCompatibility(p1: CompatibilityProfile, p2: CompatibilityProfile): number {
    let score = 0;

    // Love language compatibility (5 pts)
    if (p1.loveLanguage === p2.loveLanguage) score += 5;
    else if (this.areComplementaryLoveLanguages(p1.loveLanguage, p2.loveLanguage)) score += 4;
    else score += 2;

    // Attachment style compatibility (6 pts)
    if (p1.attachmentStyle === 'Secure' && p2.attachmentStyle === 'Secure') score += 6;
    else if (p1.attachmentStyle === 'Secure' || p2.attachmentStyle === 'Secure') score += 4;
    else if (p1.attachmentStyle === p2.attachmentStyle) score += 3;
    else score += 2;

    // Conflict resolution compatibility (4 pts)
    if (p1.conflictResolution === p2.conflictResolution) score += 4;
    else if (this.areComplementaryConflictStyles(p1.conflictResolution, p2.conflictResolution)) score += 3;
    else score += 2;

    // Emotional expression compatibility (5 pts)
    if (p1.emotionalExpression === p2.emotionalExpression) score += 5;
    else if (this.areSimilarEmotionalStyles(p1.emotionalExpression, p2.emotionalExpression)) score += 3;
    else score += 2;

    return score;
  }

  // =========================================================================
  // PILLAR 4: Lifestyle Fit (15 points)
  // =========================================================================
  private static scoreLifestyleFit(p1: CompatibilityProfile, p2: CompatibilityProfile): number {
    let score = 0;

    // Life stage compatibility (5 pts)
    if (p1.lifeStage === p2.lifeStage) score += 5;
    else if (this.areCompatibleLifeStages(p1.lifeStage, p2.lifeStage)) score += 3;
    else score += 2;

    // Social energy compatibility (4 pts)
    if (p1.socialEnergy === p2.socialEnergy) score += 4;
    else if (this.areSimilarSocialEnergy(p1.socialEnergy, p2.socialEnergy)) score += 3;
    else score += 2;

    // Fitness importance alignment (3 pts)
    const fitnessDiff = Math.abs(p1.fitnessImportance - p2.fitnessImportance);
    if (fitnessDiff <= 2) score += 3;
    else if (fitnessDiff <= 4) score += 2;
    else score += 1;

    // Ideal weekend similarity (3 pts)
    const weekendSimilarity = this.semanticSimilarity(p1.idealWeekend, p2.idealWeekend);
    score += Math.round(weekendSimilarity * 3);

    return score;
  }

  // =========================================================================
  // PILLAR 5: Chemistry & Communication (15 points)
  // =========================================================================
  private static scoreChemistryAndCommunication(p1: CompatibilityProfile, p2: CompatibilityProfile): number {
    let score = 0;

    // Communication style compatibility (6 pts)
    if (p1.communicationStyle === p2.communicationStyle) score += 4;
    else if (this.areComplementaryCommunicationStyles(p1.communicationStyle, p2.communicationStyle)) score += 6;
    else score += 3;

    // Humor style compatibility (4 pts)
    if (p1.humorStyle === p2.humorStyle) score += 4;
    else score += 2;

    // Intellectual connection alignment (5 pts)
    const intellectualDiff = Math.abs(p1.intellectualConnection - p2.intellectualConnection);
    if (intellectualDiff <= 1) score += 5;
    else if (intellectualDiff <= 2) score += 4;
    else if (intellectualDiff <= 3) score += 3;
    else score += 2;

    return score;
  }

  // =========================================================================
  // PILLAR 6: Physical Preferences (15 points)
  // =========================================================================
  private static scorePhysicalPreferences(p1: CompatibilityProfile, p2: CompatibilityProfile): number {
    let score = 0;

    // Physical attraction importance alignment (8 pts)
    const attractionDiff = Math.abs(p1.physicalAttractionImportance - p2.physicalAttractionImportance);
    if (attractionDiff <= 1) score += 8;
    else if (attractionDiff <= 2) score += 6;
    else if (attractionDiff <= 3) score += 4;
    else score += 2;

    // Height preference compatibility would require actual height data
    // For now, award base points (7 pts)
    score += 7;

    return score;
  }

  // =========================================================================
  // DEALBREAKER CHECKING
  // =========================================================================
  private static checkDealbreakers(p1: CompatibilityProfile, p2: CompatibilityProfile): boolean {
    // Check if either person's dealbreakers are violated
    // This is a simplified check - in production, you'd need more sophisticated logic

    // Different views on children
    const childrenConflict = p1.dealbreakers.includes('Different views on having children') ||
                              p2.dealbreakers.includes('Different views on having children');

    // Unwillingness to attend church together
    const churchConflict = (p1.dealbreakers.includes('Unwillingness to attend church together') && p2.churchAttendance === 'Rarely') ||
                           (p2.dealbreakers.includes('Unwillingness to attend church together') && p1.churchAttendance === 'Rarely');

    return childrenConflict || churchConflict;
  }

  // =========================================================================
  // HELPER METHODS
  // =========================================================================
  private static isSimilar(val1: string, val2: string, group: string[]): boolean {
    return group.includes(val1) && group.includes(val2);
  }

  private static countCommonElements(arr1: string[], arr2: string[]): number {
    return arr1.filter(item =>
      arr2.some(item2 =>
        item.toLowerCase().includes(item2.toLowerCase()) ||
        item2.toLowerCase().includes(item.toLowerCase())
      )
    ).length;
  }

  private static semanticSimilarity(text1: string, text2: string): number {
    // Simple keyword overlap calculation (0-1)
    const words1 = text1.toLowerCase().split(/\s+/);
    const words2 = text2.toLowerCase().split(/\s+/);

    const commonWords = words1.filter(word =>
      words2.includes(word) && word.length > 3
    );

    return commonWords.length / Math.max(words1.length, words2.length);
  }

  private static areComplementaryLoveLanguages(lang1: string, lang2: string): boolean {
    const complementary = [
      ['Words of Affirmation', 'Quality Time'],
      ['Acts of Service', 'Quality Time'],
      ['Physical Touch', 'Quality Time']
    ];
    return complementary.some(pair =>
      (pair[0] === lang1 && pair[1] === lang2) ||
      (pair[1] === lang1 && pair[0] === lang2)
    );
  }

  private static areComplementaryConflictStyles(style1: string, style2: string): boolean {
    return (style1 === 'Direct' && style2 === 'Reflective') ||
           (style1 === 'Reflective' && style2 === 'Direct');
  }

  private static areSimilarEmotionalStyles(style1: string, style2: string): boolean {
    const similar = [
      ['Very Open', 'Moderately Open'],
      ['Moderately Open', 'Reserved'],
      ['Reserved', 'Private']
    ];
    return similar.some(pair =>
      (pair[0] === style1 && pair[1] === style2) ||
      (pair[1] === style1 && pair[0] === style2)
    );
  }

  private static areCompatibleLifeStages(stage1: string, stage2: string): boolean {
    const compatible = [
      ['Early Career', 'Established Career'],
      ['Established Career', 'Entrepreneurial']
    ];
    return compatible.some(pair =>
      (pair[0] === stage1 && pair[1] === stage2) ||
      (pair[1] === stage1 && pair[0] === stage2)
    );
  }

  private static areSimilarSocialEnergy(energy1: string, energy2: string): boolean {
    return (energy1 === 'Balanced' || energy2 === 'Balanced') ||
           (energy1 === 'Introverted' && energy2 === 'Selective') ||
           (energy1 === 'Selective' && energy2 === 'Introverted');
  }

  private static areComplementaryCommunicationStyles(style1: string, style2: string): boolean {
    // Complementary pairs that work well together
    return (style1 === 'Thinker' && style2 === 'Feeler') ||
           (style1 === 'Feeler' && style2 === 'Thinker') ||
           (style1 === 'Visionary' && style2 === 'Doer') ||
           (style1 === 'Doer' && style2 === 'Visionary');
  }

  private static determineTier(score: number): MatchTier {
    if (score >= 90) return MatchTier.SOULMATE_SIGNAL;
    if (score >= 80) return MatchTier.HIGHLY_RECOMMENDED;
    if (score >= 70) return MatchTier.STRONG_COMPATIBILITY;
    return MatchTier.WORTH_EXPLORING;
  }

  private static generateMatchRationale(
    p1: CompatibilityProfile,
    p2: CompatibilityProfile,
    a1: ArchetypeAssignment,
    a2: ArchetypeAssignment,
    score: number
  ): string {
    const tier = this.determineTier(score);
    const archetype1 = a1.primaryArchetype;
    const archetype2 = a2.primaryArchetype;

    // Get shared values
    const sharedValues = p1.coreValues.filter(v1 =>
      p2.coreValues.some(v2 =>
        v1.toLowerCase().includes(v2.toLowerCase()) ||
        v2.toLowerCase().includes(v1.toLowerCase())
      )
    );

    let rationale = '';

    if (tier === MatchTier.SOULMATE_SIGNAL) {
      rationale = `This is a rare and beautiful alignment. As a ${archetype1} and ${archetype2}, you complement each other's strengths while sharing deep spiritual and emotional resonance. `;
    } else if (tier === MatchTier.HIGHLY_RECOMMENDED) {
      rationale = `There's strong potential here. Your ${archetype1}-${archetype2} pairing brings balance, and your shared values around ${sharedValues.slice(0, 2).join(' and ')} create solid ground. `;
    } else if (tier === MatchTier.STRONG_COMPATIBILITY) {
      rationale = `You have meaningful compatibility. Your ${archetype1} and ${archetype2} energies can work well together, with room to grow in understanding. `;
    } else {
      rationale = `This match is worth exploring. While your ${archetype1} and ${archetype2} archetypes may approach life differently, there's potential for growth and learning. `;
    }

    // Add specific alignment notes
    if (sharedValues.length >= 2) {
      rationale += `You both value ${sharedValues.slice(0, 2).join(' and ')}, which creates a strong foundation. `;
    }

    rationale += `Your spiritual rhythms ${p1.spiritualGrowthPriority >= 8 && p2.spiritualGrowthPriority >= 8 ? 'are deeply aligned' : 'offer opportunity for mutual growth'}.`;

    return rationale;
  }
}
