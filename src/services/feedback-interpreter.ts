/**
 * Feedback Interpretation Service
 * Analyzes post-pod feedback and provides insights and recommendations
 */

import { PodFeedback } from '../models/types';

export enum FeedbackSentiment {
  POSITIVE = 'Positive',
  NEUTRAL = 'Neutral',
  AWKWARD = 'Awkward',
  CONCERNING = 'Concerning',
  UNSAFE = 'Unsafe'
}

export interface FeedbackAnalysis {
  sentiment: FeedbackSentiment;
  summary: string;
  recommendation: string;
  shouldContinue: boolean;
  improvementSuggestion?: string;
  warningFlags: string[];
}

export interface PodFeedbackPair {
  user1Feedback: PodFeedback;
  user2Feedback: PodFeedback;
}

export class FeedbackInterpreter {
  /**
   * Analyze feedback from both users after a pod session
   */
  static analyzePodFeedback(
    user1Feedback: PodFeedback,
    user2Feedback: PodFeedback
  ): FeedbackAnalysis {
    const warningFlags: string[] = [];

    // Check for safety flags first
    if (!user1Feedback.feltSafe || !user2Feedback.feltSafe) {
      warningFlags.push('Safety concern reported');
      return this.createUnsafeAnalysis(user1Feedback, user2Feedback, warningFlags);
    }

    // Calculate average rating
    const avgRating = (user1Feedback.rating + user2Feedback.rating) / 2;

    // Check willingness to continue
    const bothWantContinue = user1Feedback.wouldContinue && user2Feedback.wouldContinue;
    const neitherWantsContinue = !user1Feedback.wouldContinue && !user2Feedback.wouldContinue;
    const mixedInterest = user1Feedback.wouldContinue !== user2Feedback.wouldContinue;

    // Check connection levels
    const strongConnection = user1Feedback.connectionLevel === 'Strong' && user2Feedback.connectionLevel === 'Strong';
    const weakConnection = user1Feedback.connectionLevel === 'Weak' || user2Feedback.connectionLevel === 'Weak' ||
                           user1Feedback.connectionLevel === 'None' || user2Feedback.connectionLevel === 'None';

    // Determine sentiment
    let sentiment: FeedbackSentiment;

    if (avgRating >= 4 && bothWantContinue && strongConnection) {
      sentiment = FeedbackSentiment.POSITIVE;
    } else if (avgRating >= 3 && !neitherWantsContinue) {
      sentiment = FeedbackSentiment.NEUTRAL;
    } else if (avgRating < 3 || weakConnection || neitherWantsContinue) {
      sentiment = FeedbackSentiment.AWKWARD;
    } else {
      sentiment = FeedbackSentiment.NEUTRAL;
    }

    // Analyze open feedback for red flags
    const openFeedback = [user1Feedback.openFeedback || '', user2Feedback.openFeedback || ''].join(' ').toLowerCase();

    if (this.containsRedFlags(openFeedback)) {
      warningFlags.push('Concerning language in feedback');
      sentiment = FeedbackSentiment.CONCERNING;
    }

    // Generate summary and recommendations
    return this.createAnalysis(sentiment, user1Feedback, user2Feedback, bothWantContinue, warningFlags);
  }

  /**
   * Create analysis for unsafe feedback
   */
  private static createUnsafeAnalysis(
    f1: PodFeedback,
    f2: PodFeedback,
    flags: string[]
  ): FeedbackAnalysis {
    return {
      sentiment: FeedbackSentiment.UNSAFE,
      summary: 'One or both participants reported not feeling safe during this pod. This requires immediate review.',
      recommendation: 'Pause further pods immediately. Contact both users separately to understand the situation. Review safety protocols.',
      shouldContinue: false,
      warningFlags: flags,
      improvementSuggestion: 'Ensure safety guidelines are clear before any future pods. Consider additional screening or coaching.'
    };
  }

  /**
   * Create detailed analysis based on sentiment
   */
  private static createAnalysis(
    sentiment: FeedbackSentiment,
    f1: PodFeedback,
    f2: PodFeedback,
    bothWantContinue: boolean,
    flags: string[]
  ): FeedbackAnalysis {
    switch (sentiment) {
      case FeedbackSentiment.POSITIVE:
        return {
          sentiment,
          summary: 'This pod went very well. Both participants felt connected, safe, and interested in continuing.',
          recommendation: 'Schedule the next pod. The connection is building naturally.',
          shouldContinue: true,
          warningFlags: flags,
          improvementSuggestion: 'Continue deepening conversation with next-level prompts. Encourage vulnerability.'
        };

      case FeedbackSentiment.NEUTRAL:
        return {
          sentiment,
          summary: 'The pod was okay—not bad, but not exceptional. There may be some uncertainty or slower connection building.',
          recommendation: bothWantContinue ?
            'Give it another pod. Sometimes connection takes time to develop.' :
            'Check in with both users to understand hesitation before scheduling next pod.',
          shouldContinue: bothWantContinue,
          warningFlags: flags,
          improvementSuggestion: 'Focus on lighter, more conversational prompts. Reduce pressure. Allow space for organic flow.'
        };

      case FeedbackSentiment.AWKWARD:
        return {
          sentiment,
          summary: 'This pod felt awkward or disconnected. One or both participants are uncertain about continuing.',
          recommendation: 'Reach out to both users individually. Ask what felt off. Offer to pause or end the match gracefully.',
          shouldContinue: false,
          warningFlags: flags,
          improvementSuggestion: 'In future matches, ensure prompts match communication styles. Consider pre-pod icebreaker activities.'
        };

      case FeedbackSentiment.CONCERNING:
        return {
          sentiment,
          summary: 'There are concerning elements in the feedback that need review.',
          recommendation: 'Pause pods. Review feedback details. Contact users if needed.',
          shouldContinue: false,
          warningFlags: flags,
          improvementSuggestion: 'Investigate the specific concerns before proceeding. Prioritize user wellbeing.'
        };

      default:
        return {
          sentiment: FeedbackSentiment.NEUTRAL,
          summary: 'Feedback analysis inconclusive.',
          recommendation: 'Manual review recommended.',
          shouldContinue: false,
          warningFlags: flags
        };
    }
  }

  /**
   * Check for red flag language in feedback
   */
  private static containsRedFlags(text: string): boolean {
    const redFlags = [
      'uncomfortable',
      'pressured',
      'pushy',
      'creepy',
      'weird vibes',
      'forced',
      'inappropriate',
      'disrespectful',
      'dismissed',
      'judged',
      'talked over',
      'wouldn\'t listen',
      'dominating',
      'aggressive'
    ];

    return redFlags.some(flag => text.includes(flag));
  }

  /**
   * Generate personalized follow-up message based on feedback
   */
  static generateFollowUpMessage(analysis: FeedbackAnalysis, userName: string): string {
    switch (analysis.sentiment) {
      case FeedbackSentiment.POSITIVE:
        return `Hi ${userName}! We're so glad your pod went well. It sounds like there's genuine connection building. Your next pod prompts are ready when you're both ready to schedule. Keep showing up as your authentic self—it's clearly resonating.`;

      case FeedbackSentiment.NEUTRAL:
        return `Hi ${userName}. Thank you for the feedback on your pod. We hear that it was okay, but maybe not exceptional. That's completely normal—sometimes connection takes time to develop. If you'd like to give it another pod, we're here to support that. If you're feeling uncertain, that's okay too. There's no pressure either way.`;

      case FeedbackSentiment.AWKWARD:
        return `Hi ${userName}. We noticed your pod may have felt a bit awkward or disconnected. That happens sometimes, and it doesn't mean anything is wrong with you or them. If you'd like to talk through it, we're here. If you'd prefer to pause or end this match, we completely understand and will handle it with care.`;

      case FeedbackSentiment.CONCERNING:
        return `Hi ${userName}. Thank you for your feedback. We want to make sure you felt safe and respected during your pod. If you're open to it, we'd love to connect briefly to hear more about your experience. Your wellbeing is our top priority.`;

      case FeedbackSentiment.UNSAFE:
        return `Hi ${userName}. We take safety very seriously, and we're so sorry you didn't feel safe during your pod. We've paused this match immediately. We'd like to connect with you as soon as possible to hear what happened and ensure you're okay. Please reach out at your earliest convenience.`;

      default:
        return `Hi ${userName}. Thank you for your feedback on your pod. We're reviewing it and will be in touch soon.`;
    }
  }

  /**
   * Determine if match should continue based on accumulated feedback
   */
  static shouldMatchContinue(feedbackHistory: FeedbackAnalysis[]): {
    continue: boolean;
    reason: string;
  } {
    // If any pod was unsafe or concerning, don't continue
    if (feedbackHistory.some(f => f.sentiment === FeedbackSentiment.UNSAFE || f.sentiment === FeedbackSentiment.CONCERNING)) {
      return {
        continue: false,
        reason: 'Safety or concerning feedback reported'
      };
    }

    // If last 2 pods were awkward, probably not a good fit
    if (feedbackHistory.length >= 2) {
      const lastTwo = feedbackHistory.slice(-2);
      if (lastTwo.every(f => f.sentiment === FeedbackSentiment.AWKWARD)) {
        return {
          continue: false,
          reason: 'Multiple awkward pods suggest incompatibility'
        };
      }
    }

    // If mostly positive or neutral, continue
    const positiveCount = feedbackHistory.filter(f => f.sentiment === FeedbackSentiment.POSITIVE).length;
    const totalCount = feedbackHistory.length;

    if (positiveCount / totalCount >= 0.6) {
      return {
        continue: true,
        reason: 'Strong positive connection developing'
      };
    }

    // Default to continue with caution
    return {
      continue: true,
      reason: 'Connection still building—worth continuing'
    };
  }
}
