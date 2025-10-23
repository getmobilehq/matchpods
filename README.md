# 🙏 MatchPods

**Spiritually intelligent matchmaking platform for Christian singles seeking emotionally safe and purpose-driven relationships.**

MatchPods is a faith-inspired, psychologically grounded matchmaking system that guides Christian singles toward deep, meaningful connections through curated "pod" conversations—not endless swiping.

---

## ✨ Features

### Core Systems

1. **🎭 Archetype Assignment**
   - 8 personality archetypes (Visionary, Nurturer, Anchor, Flame, Encourager, Sage, Builder, Healer)
   - AI-driven assignment based on 44+ questionnaire responses
   - Primary and secondary archetype identification

2. **💝 SoulMatch Scoring Engine**
   - 100-point compatibility scoring across 6 pillars:
     - Spiritual Alignment (15 pts)
     - Purpose & Core Values (20 pts)
     - Emotional Compatibility (20 pts)
     - Lifestyle Fit (15 pts)
     - Chemistry & Communication (15 pts)
     - Physical Preferences (15 pts)
   - Dealbreaker detection
   - Archetype compatibility bonuses

3. **💬 Pod Conversation Prompts**
   - 5 guided video sessions per match
   - Archetype-aware, spiritually grounded questions
   - Progressive depth (Foundation → Discernment)
   - Customized for each unique pairing

4. **📊 Feedback Interpretation**
   - Post-pod sentiment analysis
   - Safety monitoring
   - Improvement recommendations
   - Continuation guidance

5. **🛡️ Safety Monitoring**
   - Real-time content scanning
   - Red flag detection (coercion, manipulation, pressure)
   - Multi-level severity system
   - Automated safety reports

---

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Build the project
npm run build

# Run the demo
npm run demo
```

### Development

```bash
# Watch mode with auto-reload
npm run dev

# Type checking
npm run type-check
```

---

## 📖 Usage

### Complete Flow Example

```typescript
import {
  ArchetypeService,
  SoulMatchEngine,
  PromptGenerator,
  MatchSummaryGenerator,
  FeedbackInterpreter,
  SafetyMonitor
} from './src';

// 1. Assign archetypes
const userArchetype = ArchetypeService.assignArchetypes(compatibilityProfile);

// 2. Calculate match score
const matchScore = SoulMatchEngine.calculateMatchScore(
  user1Profile,
  user2Profile,
  user1Archetype,
  user2Archetype
);

// 3. Generate match summary
const summary = MatchSummaryGenerator.generateMatchSummary(
  user1,
  user2,
  user1Compat,
  user2Compat,
  user1Archetype,
  user2Archetype,
  matchScore
);

// 4. Generate pod prompts
const podPrompts = PromptGenerator.generatePodPrompts(
  1, // Pod number
  user1Archetype,
  user2Archetype,
  user1Profile,
  user2Profile
);

// 5. Analyze feedback
const analysis = FeedbackInterpreter.analyzePodFeedback(
  user1Feedback,
  user2Feedback
);

// 6. Safety check
const safetyCheck = SafetyMonitor.scanContent(userId, content);
```

See `src/example-usage.ts` for a complete working example.

---

## 🎭 Archetypes

### The Eight Core Archetypes

1. **The Visionary** - Purpose-driven leader with strategic vision
2. **The Nurturer** - Warmhearted caregiver who creates emotional safety
3. **The Anchor** - Stable, dependable presence of calm and loyalty
4. **The Flame** - Passionate soul bringing excitement and adventure
5. **The Encourager** - Uplifting spirit who speaks life into others
6. **The Sage** - Wise, reflective thinker seeking truth
7. **The Builder** - Practical doer creating stability through action
8. **The Healer** - Sensitive soul bringing restoration and grace

Each archetype has:
- Core traits
- Love strengths
- Growth edges
- Ideal matches
- Caution matches

---

## 💝 Matching Tiers

Based on total compatibility score:

- **90+ points** = 🌟 Soulmate Signal
- **80+ points** = ✨ Highly Recommended
- **70+ points** = 💪 Strong Compatibility
- **60+ points** = 🤔 Worth Exploring

---

## 📋 Onboarding Questionnaire

The compatibility questionnaire covers:

1. **Spiritual Life** - Church attendance, prayer, Bible study, growth priorities
2. **Purpose & Values** - Core values, life purpose, calling
3. **Emotional Compatibility** - Love language, attachment style, conflict resolution
4. **Lifestyle** - Life stage, social energy, ideal weekend
5. **Communication** - Communication style, humor, intellectual connection
6. **Physical Preferences** - Attraction importance, preferences
7. **Dealbreakers** - Non-negotiables, boundaries
8. **Relationship Vision** - Goals, growth areas, ideal partner

See `src/questionnaires/compatibility-questionnaire.ts` for the full questionnaire.

---

## 🔄 Pod Journey

### 5 Guided Conversation Sessions

**Pod 1: Foundations of Faith & Story**
- Theme: Getting to know each other
- Focus: Honoring journeys with curiosity and grace

**Pod 2: Purpose, Values & Kingdom Vision**
- Theme: Aligning on what matters
- Focus: Discovering how God has uniquely wired each person

**Pod 3: Emotional Connection & Vulnerability**
- Theme: Understanding hearts and patterns
- Focus: Creating safety to be fully known and loved

**Pod 4: Life Vision & Everyday Compatibility**
- Theme: The practical and the beautiful
- Focus: Exploring how faith meets real life together

**Pod 5: Discernment & Next Steps**
- Theme: Where is God leading?
- Focus: Seeking wisdom and listening to hearts

---

## 🛡️ Safety Features

### Multi-Level Safety System

**Critical Flags:**
- Coercion or threats
- Sexual pressure
- Manipulation using faith

**High Severity:**
- Love bombing
- Inappropriate pressure
- Financial manipulation

**Medium Severity:**
- Dismissive language
- Controlling patterns
- Judgmental speech

**Low Severity:**
- Excessive negativity
- Concerning emotional states

All flagged content generates detailed safety reports for review.

---

## 🏗️ Project Structure

```
matchpods/
├── src/
│   ├── models/
│   │   ├── types.ts              # Core type definitions
│   │   └── archetypes.ts         # Archetype definitions
│   ├── services/
│   │   ├── archetype-service.ts  # Archetype assignment logic
│   │   ├── soulmatch-engine.ts   # Match scoring algorithm
│   │   ├── prompt-generator.ts   # Pod conversation prompts
│   │   ├── match-summary.ts      # Match summaries
│   │   ├── feedback-interpreter.ts # Feedback analysis
│   │   └── safety-monitor.ts     # Safety monitoring
│   ├── questionnaires/
│   │   └── compatibility-questionnaire.ts
│   ├── index.ts                  # Main exports
│   └── example-usage.ts          # Demo/example
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

---

## 🔌 Integration Points

### External Services (to be integrated)

- **Supabase** - User data, auth, profiles
- **Cal.com** - Pod session scheduling
- **LiveKit** - Video pod infrastructure
- **WhatsApp Cloud API** - Match notifications and reminders
- **OpenAI** (optional) - Enhanced prompt generation

---

## 🎯 Scoring System Details

### Pillar Breakdown

**1. Spiritual Alignment (15 pts)**
- Church attendance alignment (4 pts)
- Prayer frequency alignment (4 pts)
- Bible study alignment (3 pts)
- Spiritual growth priority (4 pts)

**2. Purpose & Core Values (20 pts)**
- Core values overlap (10 pts)
- Life purpose alignment (5 pts)
- Care alignment (5 pts)

**3. Emotional Compatibility (20 pts)**
- Love language compatibility (5 pts)
- Attachment style compatibility (6 pts)
- Conflict resolution (4 pts)
- Emotional expression (5 pts)

**4. Lifestyle Fit (15 pts)**
- Life stage compatibility (5 pts)
- Social energy alignment (4 pts)
- Fitness importance (3 pts)
- Weekend similarity (3 pts)

**5. Chemistry & Communication (15 pts)**
- Communication style (6 pts)
- Humor compatibility (4 pts)
- Intellectual connection (5 pts)

**6. Physical Preferences (15 pts)**
- Attraction importance alignment (8 pts)
- Height/physical preferences (7 pts)

**Archetype Bonus:** -3 to +5 points based on archetype pairing

---

## 🙏 Philosophy

MatchPods is built on the belief that:

1. **Faith should be foundational**, not an afterthought
2. **Emotional safety is essential** for genuine connection
3. **Deep conversation beats superficial swiping**
4. **Compatibility can be measured**, but love is built
5. **Every person deserves to be seen, known, and valued**

We're not just building an app—we're building a movement to restore trust, depth, and spiritual alignment in modern Christian relationships.

---

## 📝 License

ISC

---

## 🤝 Contributing

This is a private repository for the MatchPods platform. For questions or contributions, please contact the development team.

---

## 🌟 Acknowledgments

Built with wisdom, prayer, and a commitment to helping Christian singles find meaningful, God-honoring relationships.

*"Two are better than one, because they have a good return for their labor." - Ecclesiastes 4:9*

---

**MatchPods** - Where faith meets connection.
