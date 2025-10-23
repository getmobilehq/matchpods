/**
 * Archetype Assignment Service
 * Analyzes questionnaire responses to assign primary and secondary archetypes
 */

import { Archetype, ArchetypeAssignment, CompatibilityProfile } from '../models/types';
import { ARCHETYPE_DEFINITIONS } from '../models/archetypes';

interface ArchetypeScore {
  archetype: Archetype;
  score: number;
  indicators: string[];
}

export class ArchetypeService {
  /**
   * Assign archetypes based on compatibility profile
   */
  static assignArchetypes(profile: CompatibilityProfile): ArchetypeAssignment {
    const scores = this.calculateArchetypeScores(profile);

    // Sort by score descending
    scores.sort((a, b) => b.score - a.score);

    const primaryArchetype = scores[0]!.archetype;
    const secondaryArchetype = scores[1]!.archetype;

    // Calculate confidence (0-100)
    const confidence = this.calculateConfidence(scores);

    return {
      userId: profile.userId,
      primaryArchetype,
      secondaryArchetype,
      traits: [
        {
          archetype: primaryArchetype,
          coreTraits: ARCHETYPE_DEFINITIONS[primaryArchetype].coreTraits,
          loveStrengths: ARCHETYPE_DEFINITIONS[primaryArchetype].loveStrengths,
          growthEdges: ARCHETYPE_DEFINITIONS[primaryArchetype].growthEdges
        },
        {
          archetype: secondaryArchetype,
          coreTraits: ARCHETYPE_DEFINITIONS[secondaryArchetype].coreTraits,
          loveStrengths: ARCHETYPE_DEFINITIONS[secondaryArchetype].loveStrengths,
          growthEdges: ARCHETYPE_DEFINITIONS[secondaryArchetype].growthEdges
        }
      ],
      confidence,
      assignedAt: new Date()
    };
  }

  /**
   * Calculate scores for each archetype
   */
  private static calculateArchetypeScores(profile: CompatibilityProfile): ArchetypeScore[] {
    const scores: ArchetypeScore[] = Object.values(Archetype).map(archetype => ({
      archetype,
      score: 0,
      indicators: []
    }));

    // VISIONARY scoring
    const visionaryScore = scores.find(s => s.archetype === Archetype.VISIONARY)!;
    if (profile.lifePurpose.toLowerCase().includes('impact') ||
        profile.lifePurpose.toLowerCase().includes('legacy') ||
        profile.lifePurpose.toLowerCase().includes('change')) {
      visionaryScore.score += 15;
      visionaryScore.indicators.push('Purpose-driven language in life purpose');
    }
    if (profile.communicationStyle === 'Visionary') {
      visionaryScore.score += 20;
      visionaryScore.indicators.push('Self-identified as Visionary communicator');
    }
    if (profile.spiritualGrowthPriority >= 8) {
      visionaryScore.score += 10;
      visionaryScore.indicators.push('High spiritual growth priority');
    }
    if (profile.careAboutMost.toLowerCase().includes('future') ||
        profile.careAboutMost.toLowerCase().includes('vision') ||
        profile.careAboutMost.toLowerCase().includes('mission')) {
      visionaryScore.score += 12;
      visionaryScore.indicators.push('Future-focused values');
    }

    // NURTURER scoring
    const nurturerScore = scores.find(s => s.archetype === Archetype.NURTURER)!;
    if (profile.loveLanguage === 'Acts of Service') {
      nurturerScore.score += 15;
      nurturerScore.indicators.push('Love language: Acts of Service');
    }
    if (profile.communicationStyle === 'Feeler') {
      nurturerScore.score += 18;
      nurturerScore.indicators.push('Feeling-oriented communication');
    }
    if (profile.emotionalExpression === 'Very Open' || profile.emotionalExpression === 'Moderately Open') {
      nurturerScore.score += 10;
      nurturerScore.indicators.push('Open emotional expression');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('family') ||
                                     v.toLowerCase().includes('service') ||
                                     v.toLowerCase().includes('compassion'))) {
      nurturerScore.score += 12;
      nurturerScore.indicators.push('Caregiver-oriented values');
    }
    if (profile.emotionalNeeds?.toLowerCase().includes('support') ||
        profile.emotionalNeeds?.toLowerCase().includes('care') ||
        profile.emotionalNeeds?.toLowerCase().includes('compassion')) {
      nurturerScore.score += 8;
      nurturerScore.indicators.push('Nurturing emotional language');
    }

    // ANCHOR scoring
    const anchorScore = scores.find(s => s.archetype === Archetype.ANCHOR)!;
    if (profile.conflictResolution === 'Reflective') {
      anchorScore.score += 12;
      anchorScore.indicators.push('Reflective conflict resolution');
    }
    if (profile.relationshipGoals.toLowerCase().includes('stable') ||
        profile.relationshipGoals.toLowerCase().includes('steady') ||
        profile.relationshipGoals.toLowerCase().includes('reliable')) {
      anchorScore.score += 15;
      anchorScore.indicators.push('Stability-focused relationship goals');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('loyalty') ||
                                     v.toLowerCase().includes('trust') ||
                                     v.toLowerCase().includes('stability'))) {
      anchorScore.score += 12;
      anchorScore.indicators.push('Stability-oriented values');
    }
    if (profile.churchAttendance === 'Weekly' && profile.bibleStudy === 'Daily') {
      anchorScore.score += 10;
      anchorScore.indicators.push('Consistent spiritual practices');
    }
    if (profile.emotionalExpression === 'Reserved' || profile.emotionalExpression === 'Private') {
      anchorScore.score += 8;
      anchorScore.indicators.push('Reserved emotional expression');
    }

    // FLAME scoring
    const flameScore = scores.find(s => s.archetype === Archetype.FLAME)!;
    if (profile.idealWeekend.toLowerCase().includes('adventure') ||
        profile.idealWeekend.toLowerCase().includes('spontaneous') ||
        profile.idealWeekend.toLowerCase().includes('exciting')) {
      flameScore.score += 15;
      flameScore.indicators.push('Adventure-seeking lifestyle');
    }
    if (profile.socialEnergy === 'Highly Social') {
      flameScore.score += 12;
      flameScore.indicators.push('High social energy');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('adventure') ||
                                     v.toLowerCase().includes('passion') ||
                                     v.toLowerCase().includes('excitement'))) {
      flameScore.score += 14;
      flameScore.indicators.push('Passion-driven values');
    }
    if (profile.humorStyle === 'Playful' || profile.humorStyle === 'Slapstick') {
      flameScore.score += 10;
      flameScore.indicators.push('Playful humor style');
    }
    if (profile.prayerFrequency === 'Multiple times daily') {
      flameScore.score += 8;
      flameScore.indicators.push('Zealous prayer life');
    }

    // ENCOURAGER scoring
    const encouragerScore = scores.find(s => s.archetype === Archetype.ENCOURAGER)!;
    if (profile.loveLanguage === 'Words of Affirmation') {
      encouragerScore.score += 18;
      encouragerScore.indicators.push('Love language: Words of Affirmation');
    }
    if (profile.relationshipGoals.toLowerCase().includes('encourage') ||
        profile.relationshipGoals.toLowerCase().includes('support') ||
        profile.relationshipGoals.toLowerCase().includes('uplift')) {
      encouragerScore.score += 15;
      encouragerScore.indicators.push('Encouraging relationship vision');
    }
    if (profile.communicationStyle === 'Feeler') {
      encouragerScore.score += 10;
      encouragerScore.indicators.push('Feeling-oriented communication');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('hope') ||
                                     v.toLowerCase().includes('faith') ||
                                     v.toLowerCase().includes('encouragement'))) {
      encouragerScore.score += 12;
      encouragerScore.indicators.push('Hope-focused values');
    }
    if (profile.spiritualGrowthPriority >= 8) {
      encouragerScore.score += 8;
      encouragerScore.indicators.push('Strong faith foundation');
    }

    // SAGE scoring
    const sageScore = scores.find(s => s.archetype === Archetype.SAGE)!;
    if (profile.communicationStyle === 'Thinker') {
      sageScore.score += 18;
      sageScore.indicators.push('Analytical communication style');
    }
    if (profile.intellectualConnection >= 8) {
      sageScore.score += 15;
      sageScore.indicators.push('High value on intellectual connection');
    }
    if (profile.bibleStudy === 'Daily' && profile.spiritualGrowthPriority >= 8) {
      sageScore.score += 12;
      sageScore.indicators.push('Deep spiritual study');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('wisdom') ||
                                     v.toLowerCase().includes('truth') ||
                                     v.toLowerCase().includes('knowledge'))) {
      sageScore.score += 12;
      sageScore.indicators.push('Wisdom-oriented values');
    }
    if (profile.lifePurpose.toLowerCase().includes('teach') ||
        profile.lifePurpose.toLowerCase().includes('learn') ||
        profile.lifePurpose.toLowerCase().includes('understand')) {
      sageScore.score += 10;
      sageScore.indicators.push('Learning-focused purpose');
    }

    // BUILDER scoring
    const builderScore = scores.find(s => s.archetype === Archetype.BUILDER)!;
    if (profile.communicationStyle === 'Doer') {
      builderScore.score += 20;
      builderScore.indicators.push('Action-oriented communication');
    }
    if (profile.loveLanguage === 'Acts of Service') {
      builderScore.score += 15;
      builderScore.indicators.push('Love through action');
    }
    if (profile.lifeStage === 'Entrepreneurial' || profile.lifeStage === 'Established Career') {
      builderScore.score += 10;
      builderScore.indicators.push('Career-focused life stage');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('work') ||
                                     v.toLowerCase().includes('building') ||
                                     v.toLowerCase().includes('providing'))) {
      builderScore.score += 12;
      builderScore.indicators.push('Builder-oriented values');
    }
    if (profile.relationshipGoals.toLowerCase().includes('build') ||
        profile.relationshipGoals.toLowerCase().includes('create') ||
        profile.relationshipGoals.toLowerCase().includes('foundation')) {
      builderScore.score += 10;
      builderScore.indicators.push('Building-focused relationship goals');
    }

    // HEALER scoring
    const healerScore = scores.find(s => s.archetype === Archetype.HEALER)!;
    if (profile.attachmentStyle === 'Secure' || profile.attachmentStyle === 'Anxious') {
      healerScore.score += 10;
      healerScore.indicators.push('Emotionally aware attachment style');
    }
    if (profile.emotionalExpression === 'Very Open') {
      healerScore.score += 12;
      healerScore.indicators.push('High emotional openness');
    }
    if (profile.loveLanguage === 'Quality Time' || profile.loveLanguage === 'Physical Touch') {
      healerScore.score += 10;
      healerScore.indicators.push('Intimate connection love language');
    }
    if (profile.coreValues.some(v => v.toLowerCase().includes('healing') ||
                                     v.toLowerCase().includes('grace') ||
                                     v.toLowerCase().includes('restoration'))) {
      healerScore.score += 15;
      healerScore.indicators.push('Healing-oriented values');
    }
    if (profile.relationshipGoals.toLowerCase().includes('safe') ||
        profile.relationshipGoals.toLowerCase().includes('heal') ||
        profile.relationshipGoals.toLowerCase().includes('vulnerable')) {
      healerScore.score += 12;
      healerScore.indicators.push('Emotional safety focus');
    }
    if (profile.growthAreas.toLowerCase().includes('boundaries') ||
        profile.growthAreas.toLowerCase().includes('self-care')) {
      healerScore.score += 8;
      healerScore.indicators.push('Healer growth patterns');
    }

    return scores;
  }

  /**
   * Calculate confidence score (0-100) based on score distribution
   */
  private static calculateConfidence(scores: ArchetypeScore[]): number {
    const topScore = scores[0]!.score;
    const secondScore = scores[1]!.score;
    const thirdScore = scores[2]!.score;

    // Higher confidence if top two scores are clearly separated from the rest
    const gap1to2 = topScore - secondScore;
    const gap2to3 = secondScore - thirdScore;

    // Base confidence on score strength
    let confidence = Math.min(topScore / 100 * 100, 100);

    // Adjust based on separation
    if (gap1to2 >= 10) confidence += 10;
    if (gap1to2 >= 20) confidence += 10;
    if (gap2to3 >= 10) confidence += 5;

    return Math.min(Math.round(confidence), 100);
  }

  /**
   * Get archetype narrative description
   */
  static getArchetypeNarrative(assignment: ArchetypeAssignment): string {
    const primary = ARCHETYPE_DEFINITIONS[assignment.primaryArchetype];
    const secondary = ARCHETYPE_DEFINITIONS[assignment.secondaryArchetype];

    return `A ${primary.name} at heart with ${secondary.name} qualities—${primary.description.split('.')[0]!.toLowerCase()}, balanced with ${secondary.coreTraits[0]!.toLowerCase()} and ${secondary.coreTraits[1]!.toLowerCase()} energy.`;
  }
}
