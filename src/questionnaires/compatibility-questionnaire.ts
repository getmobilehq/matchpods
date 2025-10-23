/**
 * MatchPods Compatibility Questionnaire
 * Deep, spiritually-aware questions for matching Christian singles
 */

export interface Question {
  id: string;
  section: string;
  question: string;
  type: 'text' | 'select' | 'multiselect' | 'scale' | 'textarea';
  options?: string[];
  min?: number;
  max?: number;
  required: boolean;
  warmIntro?: string; // Gentle, faith-rooted context
}

export const COMPATIBILITY_QUESTIONNAIRE: Question[] = [
  // ========================================================================
  // SECTION 1: SPIRITUAL LIFE (15 points weight)
  // ========================================================================
  {
    id: 'church_attendance',
    section: 'Spiritual Life',
    warmIntro: 'Let\'s start with your faith journey. There\'s no right or wrong answer here—just your honest rhythm with God.',
    question: 'How often do you attend church or worship gatherings?',
    type: 'select',
    options: ['Weekly', 'Monthly', 'Occasionally', 'Rarely'],
    required: true
  },
  {
    id: 'prayer_frequency',
    section: 'Spiritual Life',
    question: 'How often do you pray?',
    type: 'select',
    options: ['Multiple times daily', 'Daily', 'Weekly', 'Occasionally'],
    required: true
  },
  {
    id: 'bible_study',
    section: 'Spiritual Life',
    question: 'How frequently do you engage with Scripture?',
    type: 'select',
    options: ['Daily', 'Weekly', 'Monthly', 'Rarely'],
    required: true
  },
  {
    id: 'spiritual_growth_priority',
    section: 'Spiritual Life',
    question: 'On a scale of 1-10, how important is spiritual growth in your daily life?',
    type: 'scale',
    min: 1,
    max: 10,
    required: true
  },
  {
    id: 'faith_in_relationship',
    section: 'Spiritual Life',
    warmIntro: 'This is a space to be real and vulnerable.',
    question: 'What role do you want faith to play in your future relationship?',
    type: 'textarea',
    required: true
  },
  {
    id: 'spiritual_practices',
    section: 'Spiritual Life',
    question: 'Which spiritual practices are meaningful to you? (Select all that apply)',
    type: 'multiselect',
    options: [
      'Corporate worship',
      'Personal prayer',
      'Bible study',
      'Fasting',
      'Journaling',
      'Christian community',
      'Serving others',
      'Meditation/contemplation',
      'Worship music',
      'Spiritual mentorship'
    ],
    required: true
  },

  // ========================================================================
  // SECTION 2: PURPOSE & CORE VALUES (20 points weight)
  // ========================================================================
  {
    id: 'core_values',
    section: 'Purpose & Values',
    warmIntro: 'Let\'s explore what matters most to you—the foundation of who you are.',
    question: 'What are your top 3-5 core values? (e.g., Family, Service, Growth, Adventure, Integrity)',
    type: 'textarea',
    required: true
  },
  {
    id: 'life_purpose',
    section: 'Purpose & Values',
    question: 'How would you describe your life purpose or calling?',
    type: 'textarea',
    required: true
  },
  {
    id: 'care_about_most',
    section: 'Purpose & Values',
    question: 'What do you care about most in the world right now?',
    type: 'textarea',
    required: true
  },
  {
    id: 'work_meaning',
    section: 'Purpose & Values',
    question: 'How do you view your work or career in relation to your faith?',
    type: 'select',
    options: [
      'It\'s my calling and ministry',
      'It\'s a way to serve and provide',
      'It\'s necessary but not central to purpose',
      'I\'m still figuring that out'
    ],
    required: true
  },
  {
    id: 'service_passion',
    section: 'Purpose & Values',
    question: 'What cause or community do you feel called to serve?',
    type: 'textarea',
    required: false
  },

  // ========================================================================
  // SECTION 3: EMOTIONAL COMPATIBILITY (20 points weight)
  // ========================================================================
  {
    id: 'love_language',
    section: 'Emotional Compatibility',
    warmIntro: 'Understanding how you give and receive love helps us find someone who truly sees you.',
    question: 'What is your primary love language?',
    type: 'select',
    options: [
      'Words of Affirmation',
      'Quality Time',
      'Receiving Gifts',
      'Acts of Service',
      'Physical Touch'
    ],
    required: true
  },
  {
    id: 'attachment_style',
    section: 'Emotional Compatibility',
    question: 'Which attachment style resonates most with you in relationships?',
    type: 'select',
    options: [
      'Secure (comfortable with intimacy and independence)',
      'Anxious (desire closeness, worry about partner\'s love)',
      'Avoidant (value independence, uncomfortable with deep closeness)',
      'Fearful-Avoidant (want closeness but fear being hurt)'
    ],
    required: true
  },
  {
    id: 'conflict_resolution',
    section: 'Emotional Compatibility',
    question: 'How do you typically handle conflict in relationships?',
    type: 'select',
    options: [
      'Direct—I address it head-on',
      'Reflective—I need time to process before discussing',
      'Avoidant—I prefer to let things cool down naturally',
      'Mediator-seeking—I like having a third party help'
    ],
    required: true
  },
  {
    id: 'emotional_expression',
    section: 'Emotional Compatibility',
    question: 'How comfortable are you expressing emotions?',
    type: 'select',
    options: [
      'Very Open—I share feelings easily',
      'Moderately Open—With the right person',
      'Reserved—I keep most feelings private',
      'Private—I rarely share deep emotions'
    ],
    required: true
  },
  {
    id: 'emotional_needs',
    section: 'Emotional Compatibility',
    question: 'What do you need most emotionally from a partner?',
    type: 'textarea',
    required: true
  },

  // ========================================================================
  // SECTION 4: LIFESTYLE FIT (15 points weight)
  // ========================================================================
  {
    id: 'life_stage',
    section: 'Lifestyle',
    warmIntro: 'Let\'s talk about where you are in life right now.',
    question: 'Which life stage best describes you?',
    type: 'select',
    options: [
      'Early Career',
      'Established Career',
      'Entrepreneurial',
      'Transitioning',
      'Sabbatical'
    ],
    required: true
  },
  {
    id: 'social_energy',
    section: 'Lifestyle',
    question: 'How would you describe your social energy?',
    type: 'select',
    options: [
      'Highly Social—I thrive around people',
      'Balanced—I enjoy both social time and solitude',
      'Introverted—I recharge alone',
      'Selective—Small, deep connections over large groups'
    ],
    required: true
  },
  {
    id: 'ideal_weekend',
    section: 'Lifestyle',
    question: 'Describe your ideal weekend.',
    type: 'textarea',
    required: true
  },
  {
    id: 'fitness_importance',
    section: 'Lifestyle',
    question: 'How important is physical fitness and health to you? (1-10)',
    type: 'scale',
    min: 1,
    max: 10,
    required: true
  },
  {
    id: 'home_environment',
    section: 'Lifestyle',
    question: 'What kind of home environment do you thrive in?',
    type: 'select',
    options: [
      'Peaceful and quiet',
      'Warm and welcoming with guests',
      'Creative and expressive',
      'Minimalist and organized',
      'Vibrant and active'
    ],
    required: true
  },

  // ========================================================================
  // SECTION 5: COMMUNICATION & CHEMISTRY (15 points weight)
  // ========================================================================
  {
    id: 'communication_style',
    section: 'Communication & Chemistry',
    warmIntro: 'Connection happens through conversation. Let\'s understand how you communicate.',
    question: 'Which communication style fits you best?',
    type: 'select',
    options: [
      'Thinker—I process logically and analytically',
      'Feeler—I lead with emotions and empathy',
      'Doer—I\'m practical and action-oriented',
      'Visionary—I focus on ideas and possibilities'
    ],
    required: true
  },
  {
    id: 'humor_style',
    section: 'Communication & Chemistry',
    question: 'What\'s your humor style?',
    type: 'select',
    options: ['Witty', 'Playful', 'Dry', 'Slapstick', 'Sincere'],
    required: true
  },
  {
    id: 'intellectual_connection',
    section: 'Communication & Chemistry',
    question: 'How important is intellectual connection to you? (1-10)',
    type: 'scale',
    min: 1,
    max: 10,
    required: true
  },
  {
    id: 'conversation_topics',
    section: 'Communication & Chemistry',
    question: 'What topics do you love talking about? (Select all that apply)',
    type: 'multiselect',
    options: [
      'Faith and theology',
      'Life purpose and dreams',
      'Current events and culture',
      'Books and ideas',
      'Personal growth',
      'Family and relationships',
      'Adventure and travel',
      'Creativity and arts',
      'Science and nature',
      'Everyday life and humor'
    ],
    required: true
  },

  // ========================================================================
  // SECTION 6: PHYSICAL PREFERENCES (15 points weight)
  // ========================================================================
  {
    id: 'height_preference',
    section: 'Physical Preferences',
    warmIntro: 'Attraction matters. Let\'s be honest about preferences while staying open to surprises.',
    question: 'Do you have a height preference for your partner?',
    type: 'select',
    options: [
      'Yes, I prefer someone taller than me',
      'Yes, I prefer someone around my height',
      'Yes, I prefer someone shorter than me',
      'No strong preference'
    ],
    required: false
  },
  {
    id: 'physical_attraction_importance',
    section: 'Physical Preferences',
    question: 'How important is physical attraction to you? (1-10)',
    type: 'scale',
    min: 1,
    max: 10,
    required: true
  },
  {
    id: 'attraction_factors',
    section: 'Physical Preferences',
    question: 'What physical traits are you drawn to? (Be honest but kind)',
    type: 'textarea',
    required: false
  },

  // ========================================================================
  // SECTION 7: DEALBREAKERS & BOUNDARIES
  // ========================================================================
  {
    id: 'dealbreakers',
    section: 'Dealbreakers',
    warmIntro: 'Boundaries are healthy. What are your non-negotiables?',
    question: 'What are your relationship dealbreakers? (Select all that apply)',
    type: 'multiselect',
    options: [
      'Different views on having children',
      'Unwillingness to attend church together',
      'Lack of emotional availability',
      'Unresolved addiction issues',
      'Different political views',
      'Long-distance relationship',
      'Significant age gap',
      'Divorced with children',
      'Financial instability',
      'Lack of ambition'
    ],
    required: true
  },
  {
    id: 'children_desire',
    section: 'Dealbreakers',
    question: 'Do you want children in the future?',
    type: 'select',
    options: [
      'Yes, definitely',
      'Yes, open to it',
      'Unsure',
      'No, probably not',
      'No, definitely not'
    ],
    required: true
  },

  // ========================================================================
  // SECTION 8: RELATIONSHIP VISION
  // ========================================================================
  {
    id: 'relationship_goals',
    section: 'Relationship Vision',
    warmIntro: 'Finally, let\'s dream together. What does a God-honoring relationship look like to you?',
    question: 'What are you ultimately looking for in a relationship?',
    type: 'textarea',
    required: true
  },
  {
    id: 'growth_areas',
    section: 'Relationship Vision',
    question: 'What areas are you still growing in personally?',
    type: 'textarea',
    required: true
  },
  {
    id: 'ideal_partner',
    section: 'Relationship Vision',
    question: 'Describe your ideal partner—not just traits, but the feeling of being with them.',
    type: 'textarea',
    required: true
  },
  {
    id: 'relationship_timeline',
    section: 'Relationship Vision',
    question: 'What\'s your ideal timeline for finding a committed relationship?',
    type: 'select',
    options: [
      'Within the next 6 months',
      'Within the next year',
      'Within 1-2 years',
      'No rush, when it\'s right'
    ],
    required: true
  }
];

// Helper to get questions by section
export function getQuestionsBySection(section: string): Question[] {
  return COMPATIBILITY_QUESTIONNAIRE.filter(q => q.section === section);
}

// Get all sections in order
export function getSections(): string[] {
  const sections: string[] = [];
  COMPATIBILITY_QUESTIONNAIRE.forEach(q => {
    if (!sections.includes(q.section)) {
      sections.push(q.section);
    }
  });
  return sections;
}
