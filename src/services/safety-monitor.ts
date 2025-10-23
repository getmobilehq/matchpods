/**
 * Safety Monitoring Service
 * Scans user responses and interactions for emotionally unsafe language and red flags
 */

import { SafetyFlag, SafetyCheck } from '../models/types';

export interface SafetyReview {
  flag: SafetyFlag;
  reason?: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  suggestedAction: string;
  flaggedPhrases: string[];
}

export class SafetyMonitor {
  /**
   * Scan text content for safety concerns
   */
  static scanContent(userId: string, content: string): SafetyCheck {
    const review = this.reviewContent(content);

    return {
      userId,
      content,
      flag: review.flag,
      reason: review.reason,
      reviewedAt: new Date()
    };
  }

  /**
   * Perform detailed safety review of content
   */
  static reviewContent(content: string): SafetyReview {
    const lowerContent = content.toLowerCase();
    const flaggedPhrases: string[] = [];

    // Check for critical red flags (immediate review needed)
    const criticalFlags = this.checkCriticalFlags(lowerContent, flaggedPhrases);
    if (criticalFlags) return criticalFlags;

    // Check for high-severity flags
    const highFlags = this.checkHighSeverityFlags(lowerContent, flaggedPhrases);
    if (highFlags) return highFlags;

    // Check for medium-severity flags
    const mediumFlags = this.checkMediumSeverityFlags(lowerContent, flaggedPhrases);
    if (mediumFlags) return mediumFlags;

    // Check for low-severity flags
    const lowFlags = this.checkLowSeverityFlags(lowerContent, flaggedPhrases);
    if (lowFlags) return lowFlags;

    // Content is safe
    return {
      flag: SafetyFlag.SAFE,
      severity: 'low',
      suggestedAction: 'No action needed',
      flaggedPhrases: []
    };
  }

  /**
   * Check for CRITICAL safety concerns
   */
  private static checkCriticalFlags(content: string, flagged: string[]): SafetyReview | null {
    const criticalPatterns = [
      // Explicit sexual pressure or coercion
      'you owe me',
      'you should sleep with',
      'prove your love',
      'if you loved me you would',
      'real christians have sex',

      // Threats or violence
      'i will hurt',
      'you\'ll regret',
      'i know where you',
      'i\'ll find you',

      // Extreme manipulation
      'god told me we should',
      'god wants us to',
      'it\'s god\'s will that we',

      // Grooming language
      'don\'t tell anyone',
      'this is our secret',
      'keep this between us'
    ];

    for (const pattern of criticalPatterns) {
      if (content.includes(pattern)) {
        flagged.push(pattern);
        return {
          flag: SafetyFlag.REVIEW,
          reason: 'Critical safety concern: Potential coercion, manipulation, or threat detected',
          severity: 'critical',
          suggestedAction: 'IMMEDIATE REVIEW REQUIRED. Pause all communication. Contact user safety team.',
          flaggedPhrases: flagged
        };
      }
    }

    return null;
  }

  /**
   * Check for HIGH severity concerns
   */
  private static checkHighSeverityFlags(content: string, flagged: string[]): SafetyReview | null {
    const highSeverityPatterns = [
      // Love bombing
      'i love you',
      'you\'re my soulmate',
      'we\'re meant to be',
      'god showed me you\'re the one',

      // Pressure and urgency
      'we need to meet now',
      'send me your address',
      'give me your number',
      'let\'s meet alone',

      // Inappropriate sexual content
      'what are you wearing',
      'send me a picture',
      'you\'re so sexy',

      // Financial manipulation
      'i need money',
      'can you send',
      'invest with me',
      'god wants you to give',

      // Isolating language
      'don\'t talk to',
      'they don\'t understand us',
      'you don\'t need'
    ];

    for (const pattern of highSeverityPatterns) {
      if (content.includes(pattern)) {
        flagged.push(pattern);
        return {
          flag: SafetyFlag.REVIEW,
          reason: 'High severity concern: Inappropriate pressure, manipulation, or boundary violation',
          severity: 'high',
          suggestedAction: 'Review required within 24 hours. Consider pausing match and contacting users.',
          flaggedPhrases: flagged
        };
      }
    }

    return null;
  }

  /**
   * Check for MEDIUM severity concerns
   */
  private static checkMediumSeverityFlags(content: string, flagged: string[]): SafetyReview | null {
    const mediumSeverityPatterns = [
      // Dismissive or disrespectful
      'you\'re being too sensitive',
      'you\'re overreacting',
      'that\'s stupid',
      'you don\'t know what you\'re talking about',

      // Controlling language
      'you should',
      'you need to',
      'you have to',

      // Judgmental religious language
      'you\'re not a real christian',
      'god will judge you',
      'you\'re sinning',

      // Guilt-tripping
      'i\'m disappointed in you',
      'you\'re letting me down',
      'after all i\'ve done'
    ];

    let matchCount = 0;
    for (const pattern of mediumSeverityPatterns) {
      if (content.includes(pattern)) {
        flagged.push(pattern);
        matchCount++;
      }
    }

    // Only flag if multiple patterns detected
    if (matchCount >= 2) {
      return {
        flag: SafetyFlag.REVIEW,
        reason: 'Medium severity: Potentially dismissive, controlling, or judgmental language',
        severity: 'medium',
        suggestedAction: 'Review recommended. Monitor future interactions. Consider gentle warning to user.',
        flaggedPhrases: flagged
      };
    }

    return null;
  }

  /**
   * Check for LOW severity concerns (patterns to monitor)
   */
  private static checkLowSeverityFlags(content: string, flagged: string[]): SafetyReview | null {
    const lowSeverityPatterns = [
      // Excessive negativity
      'i hate',
      'everything is terrible',
      'nothing works',

      // Self-deprecation (excessive)
      'i\'m worthless',
      'i\'m a failure',
      'nobody loves me'
    ];

    let matchCount = 0;
    for (const pattern of lowSeverityPatterns) {
      if (content.includes(pattern)) {
        flagged.push(pattern);
        matchCount++;
      }
    }

    if (matchCount >= 3) {
      return {
        flag: SafetyFlag.REVIEW,
        reason: 'Low severity: Concerning emotional state or negativity patterns',
        severity: 'low',
        suggestedAction: 'Monitor for patterns. Consider wellness check-in if behavior continues.',
        flaggedPhrases: flagged
      };
    }

    return null;
  }

  /**
   * Scan questionnaire responses during onboarding
   */
  static scanQuestionnaireResponses(responses: Record<string, any>): SafetyReview {
    const allText = Object.values(responses)
      .filter(v => typeof v === 'string')
      .join(' ')
      .toLowerCase();

    return this.reviewContent(allText);
  }

  /**
   * Scan pod feedback for safety concerns
   */
  static scanPodFeedback(feedback: string, feltSafe: boolean): SafetyReview {
    if (!feltSafe) {
      return {
        flag: SafetyFlag.REVIEW,
        reason: 'User reported not feeling safe',
        severity: 'critical',
        suggestedAction: 'IMMEDIATE REVIEW. Contact user to understand safety concern. Pause match.',
        flaggedPhrases: ['felt unsafe']
      };
    }

    return this.reviewContent(feedback);
  }

  /**
   * Generate safety report for admin review
   */
  static generateSafetyReport(review: SafetyReview, userId: string, context: string): string {
    let report = `## Safety Review Report\n\n`;
    report += `**User ID:** ${userId}\n`;
    report += `**Context:** ${context}\n`;
    report += `**Severity:** ${review.severity.toUpperCase()}\n`;
    report += `**Flag Status:** ${review.flag}\n\n`;

    if (review.reason) {
      report += `**Reason:** ${review.reason}\n\n`;
    }

    if (review.flaggedPhrases.length > 0) {
      report += `**Flagged Phrases:**\n`;
      review.flaggedPhrases.forEach(phrase => {
        report += `- "${phrase}"\n`;
      });
      report += `\n`;
    }

    report += `**Suggested Action:** ${review.suggestedAction}\n\n`;

    report += `---\n`;
    report += `*This is an automated safety review. Human review may be required based on severity.*`;

    return report;
  }

  /**
   * Check if user interaction pattern is concerning
   */
  static checkInteractionPattern(
    messageCount: number,
    timeSpanHours: number,
    responseWaitTimes: number[]
  ): {
    isConcerning: boolean;
    reason?: string;
  } {
    // Love bombing: Too many messages too quickly
    if (messageCount > 50 && timeSpanHours < 24) {
      return {
        isConcerning: true,
        reason: 'Excessive messaging frequency (potential love bombing)'
      };
    }

    // Pressure: Immediate responses expected
    const avgWaitTime = responseWaitTimes.reduce((a, b) => a + b, 0) / responseWaitTimes.length;
    if (avgWaitTime < 5 && messageCount > 20) {
      return {
        isConcerning: true,
        reason: 'Expectation of immediate responses (potential pressure)'
      };
    }

    return { isConcerning: false };
  }

  /**
   * Validate consent before escalating intimacy
   */
  static validateConsentMarkers(conversation: string[]): {
    hasConsent: boolean;
    concerns: string[];
  } {
    const concerns: string[] = [];

    // Look for one-sided escalation
    const intimateTopics = ['meeting in person', 'physical intimacy', 'future plans', 'moving in'];

    for (const topic of intimateTopics) {
      const mentions = conversation.filter(msg => msg.toLowerCase().includes(topic));
      if (mentions.length > 3) {
        concerns.push(`Rapid escalation toward: ${topic}`);
      }
    }

    // Look for mutual agreement indicators
    const agreementMarkers = ['i agree', 'yes', 'i\'d like that', 'sounds good', 'i\'m comfortable'];
    const hasAgreement = conversation.some(msg =>
      agreementMarkers.some(marker => msg.toLowerCase().includes(marker))
    );

    return {
      hasConsent: hasAgreement && concerns.length === 0,
      concerns
    };
  }
}
