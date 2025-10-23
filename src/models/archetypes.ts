/**
 * MatchPods Archetype Definitions
 * Eight core personality archetypes for Christian singles
 */

import { Archetype, ArchetypeDefinition } from './types';

export const ARCHETYPE_DEFINITIONS: Record<Archetype, ArchetypeDefinition> = {
  [Archetype.VISIONARY]: {
    name: Archetype.VISIONARY,
    description: 'A purpose-driven leader who sees the bigger picture and inspires others toward a meaningful future. They lead with faith and strategic thinking.',
    coreTraits: [
      'Future-oriented',
      'Strategic thinker',
      'Inspiring',
      'Purpose-driven',
      'Faith-led leadership',
      'Big-picture focus'
    ],
    loveStrengths: [
      'Brings clarity and direction to the relationship',
      'Inspires partner toward shared purpose',
      'Strong spiritual vision',
      'Excellent at planning future together',
      'Motivates growth and ambition'
    ],
    growthEdges: [
      'May overlook present-moment connection',
      'Can be too focused on goals over feelings',
      'May struggle with emotional presence',
      'Tendency to prioritize mission over rest',
      'Needs to balance vision with intimacy'
    ],
    idealMatches: [Archetype.ANCHOR, Archetype.NURTURER, Archetype.BUILDER],
    cautionMatches: [Archetype.FLAME, Archetype.VISIONARY],
    identifyingQuestions: [
      {
        question: 'How do you see your life purpose unfolding?',
        indicativeAnswer: 'Long-term vision, legacy, impact, change-making'
      },
      {
        question: 'What role does planning play in your relationships?',
        indicativeAnswer: 'Essential, strategic, future-focused'
      }
    ]
  },

  [Archetype.NURTURER]: {
    name: Archetype.NURTURER,
    description: 'A warmhearted caregiver who creates emotional safety and tends to the needs of others with compassion and selfless love.',
    coreTraits: [
      'Compassionate',
      'Empathetic',
      'Supportive',
      'Servant-hearted',
      'Emotionally attuned',
      'Caring'
    ],
    loveStrengths: [
      'Creates deep emotional safety',
      'Highly attentive to partner needs',
      'Natural at expressing care',
      'Strong emotional intelligence',
      'Makes partner feel valued and seen'
    ],
    growthEdges: [
      'May over-give at own expense',
      'Can struggle with boundaries',
      'May avoid conflict to keep peace',
      'Risk of losing self in relationships',
      'Needs to prioritize self-care'
    ],
    idealMatches: [Archetype.VISIONARY, Archetype.BUILDER, Archetype.ENCOURAGER],
    cautionMatches: [Archetype.FLAME, Archetype.HEALER],
    identifyingQuestions: [
      {
        question: 'How do you show love to others?',
        indicativeAnswer: 'Acts of service, caring, anticipating needs'
      },
      {
        question: 'What brings you joy in relationships?',
        indicativeAnswer: 'Making others feel cared for, emotional connection'
      }
    ]
  },

  [Archetype.ANCHOR]: {
    name: Archetype.ANCHOR,
    description: 'A stable, dependable presence who brings calm, loyalty, and steadfast faith. The Anchor is the rock others can rely on.',
    coreTraits: [
      'Reliable',
      'Grounded',
      'Loyal',
      'Steady',
      'Patient',
      'Trustworthy'
    ],
    loveStrengths: [
      'Provides emotional stability',
      'Extremely loyal and committed',
      'Calming presence in chaos',
      'Consistent and predictable',
      'Strong foundation for partnership'
    ],
    growthEdges: [
      'May resist change or spontaneity',
      'Can be overly cautious',
      'May struggle with emotional expression',
      'Risk of becoming too routine-bound',
      'Needs encouragement to try new things'
    ],
    idealMatches: [Archetype.FLAME, Archetype.VISIONARY, Archetype.ENCOURAGER],
    cautionMatches: [Archetype.ANCHOR, Archetype.SAGE],
    identifyingQuestions: [
      {
        question: 'What do you value most in a relationship?',
        indicativeAnswer: 'Stability, trust, consistency, loyalty'
      },
      {
        question: 'How do you handle uncertainty?',
        indicativeAnswer: 'Stay grounded, rely on faith, maintain routine'
      }
    ]
  },

  [Archetype.FLAME]: {
    name: Archetype.FLAME,
    description: 'A passionate, energetic soul who brings excitement, spontaneity, and zeal for life. The Flame ignites joy and adventure.',
    coreTraits: [
      'Passionate',
      'Spontaneous',
      'Energetic',
      'Adventurous',
      'Expressive',
      'Enthusiastic'
    ],
    loveStrengths: [
      'Brings excitement and joy',
      'Passionate and expressive',
      'Keeps relationship fresh and dynamic',
      'Excellent at celebrating life together',
      'Inspires partner to take risks'
    ],
    growthEdges: [
      'May struggle with consistency',
      'Can be impulsive or reactive',
      'May burn out from intensity',
      'Needs help with grounding',
      'Can overlook practical needs'
    ],
    idealMatches: [Archetype.ANCHOR, Archetype.SAGE, Archetype.BUILDER],
    cautionMatches: [Archetype.FLAME, Archetype.VISIONARY],
    identifyingQuestions: [
      {
        question: 'What does a fulfilling relationship look like?',
        indicativeAnswer: 'Passionate, adventurous, exciting, spontaneous'
      },
      {
        question: 'How do you express your faith?',
        indicativeAnswer: 'Zealous, expressive worship, bold witness'
      }
    ]
  },

  [Archetype.ENCOURAGER]: {
    name: Archetype.ENCOURAGER,
    description: 'An uplifting, positive spirit who speaks life into others and believes in their potential. The Encourager is a cheerleader with deep faith.',
    coreTraits: [
      'Optimistic',
      'Affirming',
      'Supportive',
      'Faith-filled',
      'Hopeful',
      'Uplifting'
    ],
    loveStrengths: [
      'Excellent at verbal affirmation',
      'Sees best in partner',
      'Creates positive atmosphere',
      'Strong faith in relationship',
      'Naturally uplifting presence'
    ],
    growthEdges: [
      'May avoid difficult conversations',
      'Can overlook red flags',
      'May struggle with negative emotions',
      'Tendency toward toxic positivity',
      'Needs to embrace full emotional range'
    ],
    idealMatches: [Archetype.BUILDER, Archetype.HEALER, Archetype.ANCHOR],
    cautionMatches: [Archetype.SAGE, Archetype.NURTURER],
    identifyingQuestions: [
      {
        question: 'How do you support someone you care about?',
        indicativeAnswer: 'Words of encouragement, seeing potential, affirming'
      },
      {
        question: 'What is your outlook on challenges?',
        indicativeAnswer: 'Optimistic, faith-focused, hopeful'
      }
    ]
  },

  [Archetype.SAGE]: {
    name: Archetype.SAGE,
    description: 'A wise, reflective thinker who seeks depth, truth, and understanding. The Sage brings discernment and spiritual maturity.',
    coreTraits: [
      'Thoughtful',
      'Wise',
      'Reflective',
      'Discerning',
      'Intellectual',
      'Spiritually mature'
    ],
    loveStrengths: [
      'Deep intellectual connection',
      'Excellent at meaningful conversation',
      'Brings wisdom to decisions',
      'Spiritually grounded',
      'Values growth and learning together'
    ],
    growthEdges: [
      'May over-analyze relationships',
      'Can be emotionally reserved',
      'May struggle with spontaneity',
      'Tendency toward perfectionism',
      'Needs to balance thinking with feeling'
    ],
    idealMatches: [Archetype.FLAME, Archetype.ENCOURAGER, Archetype.HEALER],
    cautionMatches: [Archetype.SAGE, Archetype.ANCHOR],
    identifyingQuestions: [
      {
        question: 'What matters most in communication with a partner?',
        indicativeAnswer: 'Depth, meaning, intellectual stimulation, truth'
      },
      {
        question: 'How do you approach spiritual growth?',
        indicativeAnswer: 'Study, reflection, theological depth, wisdom-seeking'
      }
    ]
  },

  [Archetype.BUILDER]: {
    name: Archetype.BUILDER,
    description: 'A practical, action-oriented doer who creates stability through tangible work and faithful stewardship. The Builder makes things happen.',
    coreTraits: [
      'Practical',
      'Hardworking',
      'Responsible',
      'Action-oriented',
      'Reliable',
      'Resourceful'
    ],
    loveStrengths: [
      'Shows love through action',
      'Creates material security',
      'Excellent at solving problems',
      'Builds strong foundation',
      'Committed to providing and protecting'
    ],
    growthEdges: [
      'May prioritize work over connection',
      'Can struggle with emotional expression',
      'May overlook intangible needs',
      'Tendency to fix rather than listen',
      'Needs to balance doing with being'
    ],
    idealMatches: [Archetype.NURTURER, Archetype.VISIONARY, Archetype.FLAME],
    cautionMatches: [Archetype.BUILDER, Archetype.HEALER],
    identifyingQuestions: [
      {
        question: 'How do you show love?',
        indicativeAnswer: 'Acts of service, providing, building, tangible help'
      },
      {
        question: 'What role does work play in your life?',
        indicativeAnswer: 'Central, meaningful, stewardship, purpose through doing'
      }
    ]
  },

  [Archetype.HEALER]: {
    name: Archetype.HEALER,
    description: 'A sensitive, empathetic soul who brings restoration, grace, and emotional healing. The Healer creates space for vulnerability and transformation.',
    coreTraits: [
      'Empathetic',
      'Sensitive',
      'Gracious',
      'Restorative',
      'Gentle',
      'Intuitive'
    ],
    loveStrengths: [
      'Deep emotional attunement',
      'Creates safe space for vulnerability',
      'Excellent at forgiveness and grace',
      'Helps partner process emotions',
      'Naturally comforting presence'
    ],
    growthEdges: [
      'May absorb others\' pain',
      'Can struggle with boundaries',
      'May avoid healthy conflict',
      'Risk of emotional exhaustion',
      'Needs to protect own wellbeing'
    ],
    idealMatches: [Archetype.SAGE, Archetype.ENCOURAGER, Archetype.VISIONARY],
    cautionMatches: [Archetype.NURTURER, Archetype.HEALER],
    identifyingQuestions: [
      {
        question: 'How do you respond when someone is hurting?',
        indicativeAnswer: 'Deep empathy, desire to comfort, emotional presence'
      },
      {
        question: 'What draws you to someone?',
        indicativeAnswer: 'Emotional depth, vulnerability, authenticity'
      }
    ]
  }
};

// Archetype Compatibility Matrix
export const ARCHETYPE_COMPATIBILITY_BONUS: Record<Archetype, Record<Archetype, number>> = {
  [Archetype.VISIONARY]: {
    [Archetype.ANCHOR]: 5,
    [Archetype.NURTURER]: 5,
    [Archetype.BUILDER]: 5,
    [Archetype.HEALER]: 3,
    [Archetype.SAGE]: 3,
    [Archetype.ENCOURAGER]: 3,
    [Archetype.FLAME]: -2,
    [Archetype.VISIONARY]: -3
  },
  [Archetype.NURTURER]: {
    [Archetype.VISIONARY]: 5,
    [Archetype.BUILDER]: 5,
    [Archetype.ENCOURAGER]: 5,
    [Archetype.ANCHOR]: 3,
    [Archetype.SAGE]: 3,
    [Archetype.HEALER]: -2,
    [Archetype.FLAME]: -2,
    [Archetype.NURTURER]: 0
  },
  [Archetype.ANCHOR]: {
    [Archetype.FLAME]: 5,
    [Archetype.VISIONARY]: 5,
    [Archetype.ENCOURAGER]: 5,
    [Archetype.NURTURER]: 3,
    [Archetype.BUILDER]: 3,
    [Archetype.HEALER]: 3,
    [Archetype.SAGE]: -2,
    [Archetype.ANCHOR]: -3
  },
  [Archetype.FLAME]: {
    [Archetype.ANCHOR]: 5,
    [Archetype.SAGE]: 5,
    [Archetype.BUILDER]: 5,
    [Archetype.HEALER]: 3,
    [Archetype.ENCOURAGER]: 3,
    [Archetype.NURTURER]: -2,
    [Archetype.VISIONARY]: -2,
    [Archetype.FLAME]: -3
  },
  [Archetype.ENCOURAGER]: {
    [Archetype.BUILDER]: 5,
    [Archetype.HEALER]: 5,
    [Archetype.ANCHOR]: 5,
    [Archetype.VISIONARY]: 3,
    [Archetype.FLAME]: 3,
    [Archetype.NURTURER]: -2,
    [Archetype.SAGE]: -2,
    [Archetype.ENCOURAGER]: 0
  },
  [Archetype.SAGE]: {
    [Archetype.FLAME]: 5,
    [Archetype.ENCOURAGER]: 5,
    [Archetype.HEALER]: 5,
    [Archetype.VISIONARY]: 3,
    [Archetype.NURTURER]: 3,
    [Archetype.BUILDER]: 3,
    [Archetype.ANCHOR]: -2,
    [Archetype.SAGE]: -3
  },
  [Archetype.BUILDER]: {
    [Archetype.NURTURER]: 5,
    [Archetype.VISIONARY]: 5,
    [Archetype.FLAME]: 5,
    [Archetype.ENCOURAGER]: 3,
    [Archetype.ANCHOR]: 3,
    [Archetype.SAGE]: 3,
    [Archetype.HEALER]: -2,
    [Archetype.BUILDER]: -3
  },
  [Archetype.HEALER]: {
    [Archetype.SAGE]: 5,
    [Archetype.ENCOURAGER]: 5,
    [Archetype.VISIONARY]: 5,
    [Archetype.FLAME]: 3,
    [Archetype.ANCHOR]: 3,
    [Archetype.BUILDER]: -2,
    [Archetype.NURTURER]: -2,
    [Archetype.HEALER]: -3
  }
};
