/**
 * Pod Conversation Prompt Generator
 * Generates spiritually-grounded, archetype-aware prompts for guided pod sessions
 */

import { Archetype, CompatibilityProfile, ArchetypeAssignment } from '../models/types';
import { ARCHETYPE_DEFINITIONS } from '../models/archetypes';

interface PodPrompts {
  podNumber: number;
  theme: string;
  spiritualFocus: string;
  icebreaker: string;
  deepeningQuestions: string[];
  reflectionPrompt: string;
  closingPrayer?: string;
}

export class PromptGenerator {
  /**
   * Generate conversation prompts for a specific pod session
   */
  static generatePodPrompts(
    podNumber: number,
    user1Archetype: ArchetypeAssignment,
    user2Archetype: ArchetypeAssignment,
    user1Profile: CompatibilityProfile,
    user2Profile: CompatibilityProfile
  ): PodPrompts {
    // Get archetype-specific dynamics
    const archetype1 = user1Archetype.primaryArchetype;
    const archetype2 = user2Archetype.primaryArchetype;

    // Generate prompts based on pod number
    switch (podNumber) {
      case 1:
        return this.generatePod1Prompts(archetype1, archetype2, user1Profile, user2Profile);
      case 2:
        return this.generatePod2Prompts(archetype1, archetype2, user1Profile, user2Profile);
      case 3:
        return this.generatePod3Prompts(archetype1, archetype2, user1Profile, user2Profile);
      case 4:
        return this.generatePod4Prompts(archetype1, archetype2, user1Profile, user2Profile);
      case 5:
        return this.generatePod5Prompts(archetype1, archetype2, user1Profile, user2Profile);
      default:
        return this.generatePod1Prompts(archetype1, archetype2, user1Profile, user2Profile);
    }
  }

  // =========================================================================
  // POD 1: FOUNDATION - Getting to Know Each Other
  // =========================================================================
  private static generatePod1Prompts(
    a1: Archetype,
    a2: Archetype,
    p1: CompatibilityProfile,
    p2: CompatibilityProfile
  ): PodPrompts {
    return {
      podNumber: 1,
      theme: 'Foundations of Faith & Story',
      spiritualFocus: 'Honoring each other\'s journey with curiosity and grace',
      icebreaker: 'Share one thing that brought you joy this week—something simple that reminded you God is good.',
      deepeningQuestions: [
        'Tell me about a season when your faith grew the most. What was happening in your life?',
        'What does a meaningful relationship look like to you? Not just what it includes, but how it feels.',
        this.getArchetypeSpecificQuestion(a1, a2, 'foundation'),
        'If you could describe your spiritual rhythm right now, what would you say? Are you in a season of growth, rest, seeking, or something else?',
        'What\'s one thing you hope someone would understand about you that most people miss?'
      ],
      reflectionPrompt: 'Before we close, take a moment to share: What stood out to you in this conversation? Did anything surprise you or resonate deeply?',
      closingPrayer: 'Father, thank You for this moment of connection. Bless what was shared here. Give us wisdom, discernment, and open hearts as we continue to seek Your will. Amen.'
    };
  }

  // =========================================================================
  // POD 2: VALUES & PURPOSE - Aligning on What Matters
  // =========================================================================
  private static generatePod2Prompts(
    a1: Archetype,
    a2: Archetype,
    p1: CompatibilityProfile,
    p2: CompatibilityProfile
  ): PodPrompts {
    const sharedValues = this.getSharedValues(p1, p2);

    return {
      podNumber: 2,
      theme: 'Purpose, Values & Kingdom Vision',
      spiritualFocus: 'Discovering how God has uniquely wired each of you',
      icebreaker: 'What\'s one thing you believe God has called you to do or become in this season of life?',
      deepeningQuestions: [
        `I noticed you both value ${sharedValues[0] || 'growth'}. Tell me what that means to you personally and how it shows up in your daily life.`,
        'How do you see your work, calling, or career as part of God\'s bigger story for your life?',
        this.getArchetypeSpecificQuestion(a1, a2, 'purpose'),
        'What does "partnership" mean to you in a relationship? How do you envision building something together with someone?',
        'If you were in a relationship where faith was central, what would that actually look like day-to-day?'
      ],
      reflectionPrompt: 'Where do you see alignment between your callings and values? What excites you about that?',
      closingPrayer: 'Lord, thank You for the unique ways You\'ve shaped each of us. Help us see clearly where You might be leading, and give us courage to follow. Amen.'
    };
  }

  // =========================================================================
  // POD 3: EMOTIONAL LIFE - Understanding Hearts & Patterns
  // =========================================================================
  private static generatePod3Prompts(
    a1: Archetype,
    a2: Archetype,
    p1: CompatibilityProfile,
    p2: CompatibilityProfile
  ): PodPrompts {
    return {
      podNumber: 3,
      theme: 'Emotional Connection & Vulnerability',
      spiritualFocus: 'Creating safety to be fully known and fully loved',
      icebreaker: 'What\'s one way someone has made you feel truly seen or valued recently?',
      deepeningQuestions: [
        'How do you typically respond when you\'re hurt or upset in a relationship? Walk me through what happens internally and externally.',
        `Your love language is ${p1.loveLanguage}. Can you share a time when someone loved you in that way and it really landed for you?`,
        this.getArchetypeSpecificQuestion(a1, a2, 'emotional'),
        'What do you need from a partner when you\'re going through something hard? Not what you think you *should* need—what do you actually need?',
        'Tell me about a time you had to extend grace in a relationship. What did that look like, and what did you learn?',
        'Where do you feel like you\'re still growing emotionally? What are you working on in yourself?'
      ],
      reflectionPrompt: 'How did it feel to share that? Is there anything you want the other person to know about how you experience emotions or connection?',
      closingPrayer: 'Jesus, You see us fully and love us completely. Help us extend that same grace to each other. Give us courage to be vulnerable and wisdom to honor what is shared. Amen.'
    };
  }

  // =========================================================================
  // POD 4: LIFE VISION & COMPATIBILITY - The Practical & The Beautiful
  // =========================================================================
  private static generatePod4Prompts(
    a1: Archetype,
    a2: Archetype,
    p1: CompatibilityProfile,
    p2: CompatibilityProfile
  ): PodPrompts {
    return {
      podNumber: 4,
      theme: 'Life Vision & Everyday Compatibility',
      spiritualFocus: 'Exploring how faith meets real life—together',
      icebreaker: 'If you could design your ideal Saturday with a partner, what would it include?',
      deepeningQuestions: [
        'Let\'s talk about family. What did you learn about relationships—good and hard—from watching your parents or caregivers?',
        'How do you picture your life 5 years from now? Where are you living, what are you doing, who are you becoming?',
        this.getArchetypeSpecificQuestion(a1, a2, 'lifestyle'),
        'What role do you want kids to play in your future, if any? And how does that connect to your faith?',
        'How do you recharge? What does rest look like for you, and how can a partner honor that?',
        'Talk to me about money and stewardship. How do you think about providing, saving, and generosity?'
      ],
      reflectionPrompt: 'Where do you see your lifestyles and visions aligning? Where might there be tension, and how do you feel about navigating that together?',
      closingPrayer: 'God, You care about every detail of our lives. Help us build something that honors You—rooted in love, truth, and wisdom. Guide our steps. Amen.'
    };
  }

  // =========================================================================
  // POD 5: DISCERNMENT & NEXT STEPS - Where Is God Leading?
  // =========================================================================
  private static generatePod5Prompts(
    a1: Archetype,
    a2: Archetype,
    p1: CompatibilityProfile,
    p2: CompatibilityProfile
  ): PodPrompts {
    return {
      podNumber: 5,
      theme: 'Discernment, Chemistry & Prayerful Consideration',
      spiritualFocus: 'Seeking God\'s wisdom and listening to your heart',
      icebreaker: 'What\'s one thing you\'ve learned about yourself through these conversations?',
      deepeningQuestions: [
        'How have you experienced our connection over these pods? What\'s felt natural? What\'s felt uncertain?',
        this.getArchetypeSpecificQuestion(a1, a2, 'discernment'),
        'When you think about the kind of partnership you want, where do you see potential here? What excites you?',
        'What would you need in order to feel peace about moving forward—whether that\'s together or separately?',
        'How do you typically discern God\'s leading in big decisions? What are you sensing right now?',
        'If we were to continue getting to know each other, what would be important to you in that next season?'
      ],
      reflectionPrompt: 'Take a quiet moment. Ask God: What do You want me to know right now? Then share if you feel led.',
      closingPrayer: 'Lord, we trust Your timing and Your wisdom. Whatever happens next, let it be rooted in Your will and filled with Your peace. Thank You for this time together. Amen.'
    };
  }

  // =========================================================================
  // ARCHETYPE-SPECIFIC QUESTIONS
  // =========================================================================
  private static getArchetypeSpecificQuestion(a1: Archetype, a2: Archetype, context: string): string {
    const pair = `${a1}-${a2}`;

    const questions: Record<string, Record<string, string>> = {
      foundation: {
        'Visionary-Anchor': 'Visionary, how do you balance your big dreams with present-moment presence? Anchor, how do you stay grounded while supporting someone\'s vision?',
        'Visionary-Nurturer': 'Visionary, how do you make space for emotional connection amid pursuing purpose? Nurturer, how do you support big dreams without losing yourself?',
        'Flame-Anchor': 'Flame, what helps you feel grounded and safe? Anchor, what draws you to spontaneity even when it feels risky?',
        'Builder-Nurturer': 'Builder, how do you balance doing with being present? Nurturer, how do you honor someone\'s work while caring for their heart?',
        'Sage-Healer': 'Sage, how do you move from your head to your heart? Healer, how do you honor both wisdom and emotion in decision-making?',
        default: 'What strengths do you bring to a relationship, and what areas are you still growing in?'
      },
      purpose: {
        'Visionary-Builder': 'How do you see your vision (Visionary) and execution (Builder) working together to build something meaningful?',
        'Encourager-Sage': 'Encourager, how do you stay hopeful when things are hard? Sage, how do you balance truth with grace?',
        'Healer-Flame': 'Healer, what gives you energy and joy? Flame, what helps you slow down and create space for deeper connection?',
        default: 'How do you want to serve God together in a relationship? What would that partnership look like?'
      },
      emotional: {
        'Anchor-Flame': 'Anchor, what helps you open up emotionally? Flame, what helps you feel steady and secure in connection?',
        'Nurturer-Builder': 'Nurturer, how can someone love you well without you always being the giver? Builder, how do you receive care, not just provide it?',
        'Sage-Encourager': 'Sage, how do you express emotions beyond words? Encourager, how do you sit with hard emotions without rushing to fix them?',
        default: 'What does emotional safety look like to you? How do you create that for someone else?'
      },
      lifestyle: {
        'Visionary-Healer': 'Visionary, how do you rest? Healer, how do you protect your energy while staying connected?',
        'Flame-Sage': 'Flame, what does intentional, slower-paced time look like for you? Sage, when do you let go of analysis and just enjoy the moment?',
        default: 'What does a balanced life look like to you—one that honors work, rest, faith, and relationship?'
      },
      discernment: {
        'Visionary-Anchor': 'Visionary, what is God showing you about this connection? Anchor, where do you feel peace or lack of peace?',
        'Nurturer-Sage': 'Nurturer, are you honoring your own needs in this, or just focusing on the other person? Sage, what is your heart—not just your head—telling you?',
        default: 'When you pray about this connection, what do you sense? Peace? Excitement? Uncertainty? All of it?'
      }
    };

    // Try to find pair-specific question, or reverse pair
    const contextQuestions = questions[context] || {};
    return contextQuestions[pair] || contextQuestions[`${a2}-${a1}`] || contextQuestions.default || 'What excites you about building a relationship grounded in faith?';
  }

  // =========================================================================
  // HELPER METHODS
  // =========================================================================
  private static getSharedValues(p1: CompatibilityProfile, p2: CompatibilityProfile): string[] {
    return p1.coreValues.filter(v1 =>
      p2.coreValues.some(v2 =>
        v1.toLowerCase().includes(v2.toLowerCase()) ||
        v2.toLowerCase().includes(v1.toLowerCase())
      )
    );
  }

  /**
   * Generate all prompts for all 5 pods at once
   */
  static generateAllPodPrompts(
    user1Archetype: ArchetypeAssignment,
    user2Archetype: ArchetypeAssignment,
    user1Profile: CompatibilityProfile,
    user2Profile: CompatibilityProfile
  ): PodPrompts[] {
    return [1, 2, 3, 4, 5].map(podNumber =>
      this.generatePodPrompts(podNumber, user1Archetype, user2Archetype, user1Profile, user2Profile)
    );
  }

  /**
   * Get a warm, personalized intro message for the first pod
   */
  static generateWelcomeMessage(
    userName1: string,
    userName2: string,
    archetype1: Archetype,
    archetype2: Archetype
  ): string {
    return `Welcome, ${userName1} and ${userName2}!

We're so glad you're here. This first pod is about creating a safe, sacred space to get to know each other.

As a ${archetype1} and a ${archetype2}, you each bring unique gifts to this conversation. There's no pressure to impress or perform—just be yourselves, listen well, and honor what's shared.

Let's begin with a simple icebreaker, then move into deeper questions at whatever pace feels right.

Take a breath. Say a quick prayer if you'd like. And let's see where God leads this conversation.`;
  }
}
