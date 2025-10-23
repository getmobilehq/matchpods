# MatchPods Web Frontend

Faith-inspired, emotionally safe matchmaking platform for Christian singles.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: Supabase (PostgreSQL + Auth + Storage)
- **Forms**: React Hook Form + Zod validation
- **Date Handling**: date-fns

## 📁 Project Structure

```
web/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   │   ├── signup/
│   │   └── login/
│   ├── onboarding/        # 6-step compatibility questionnaire
│   ├── dashboard/         # User dashboard
│   ├── matches/           # Match discovery & details
│   ├── pods/              # Pod session interface
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   └── globals.css        # Global styles
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── select.tsx
│   │   ├── slider.tsx
│   │   └── ...
│   ├── auth/              # Auth-specific components
│   ├── onboarding/        # Questionnaire step components
│   ├── matches/           # Match cards, archetypes
│   └── pods/              # Pod session components
├── hooks/
│   ├── use-auth.ts        # Authentication state & methods
│   └── use-onboarding.ts  # Questionnaire state management
├── lib/
│   ├── supabase/          # Supabase client configuration
│   │   ├── client.ts      # Browser client
│   │   ├── server.ts      # Server client + admin
│   │   └── middleware.ts  # Auth middleware
│   ├── validation.ts      # Zod schemas for forms
│   ├── rate-limiter.ts    # Abuse prevention
│   └── utils.ts           # Utility functions
├── types/
│   └── index.ts           # Shared TypeScript types
└── middleware.ts          # Next.js middleware for auth
```

## 🎨 Design System

### Colors

**Primary** (Faith Blue)
- 50-900 scale from light to dark
- Main: `primary-600` (#006fc4)

**Secondary** (Warm Cream)
- 50-900 scale
- Main: `secondary-600` (#c58a51)

**Accent** (Gentle Orange)
- Used sparingly for CTAs
- Main: `accent-600` (#df4814)

### Typography

- **Sans**: Inter (body text, UI)
- **Serif**: Playfair Display (headings, warmth)

### Components

All components follow these principles:
- **Warm & Welcoming**: Soft shadows, rounded corners, gentle gradients
- **Faith-Inspired**: Colors and language reflect Christian values
- **Accessible**: WCAG 2.1 AA compliant, keyboard navigation
- **Mobile-First**: Responsive design starting from 320px

## 🔐 Security Implementation

### Authentication & Authorization

✅ **Row Level Security (RLS)**: All Supabase tables enforce user isolation
✅ **HTTP-Only Cookies**: Session tokens never exposed to JavaScript
✅ **Email Verification**: Required before profile completion
✅ **Rate Limiting**: Protection against brute force attacks

### Data Privacy

✅ **Input Sanitization**: All user input sanitized to prevent XSS
✅ **Zod Validation**: Type-safe validation on client and server
✅ **Consent Tracking**: GDPR-compliant consent logs
✅ **Audit Trails**: Admin actions logged for accountability

### Implemented Security Features

- Rate limiting middleware (100 req/min API, 50/hr matches, 5/day pods)
- Content safety monitoring integration
- User reporting system
- Data deletion requests (30-day grace period)
- Security event tracking

See `SECURITY_REVIEW.md` for complete security documentation.

## 🧩 Schema-to-Component Mapping

### `users` table → User Components

- **Login Form** (`app/auth/login`)
- **Signup Form** (`app/auth/signup`)
- **User Settings** (`app/settings`)
- **Profile Card** (throughout app)

### `compatibility_profiles` table → Onboarding

- **Step 1**: Spiritual Life (church, prayer, bible study, growth priority)
- **Step 2**: Faith & Values (core values, life purpose, care priorities)
- **Step 3**: Emotional Patterns (love language, attachment, conflict, expression)
- **Step 4**: Lifestyle (life stage, social energy, ideal weekend, fitness)
- **Step 5**: Preferences (communication, humor, intellectual/physical importance)
- **Step 6**: Reflection (dealbreakers, goals, growth areas, ideal partner)

### `archetype_assignments` table → Profile Display

- **Archetype Badge** (e.g., "You're a Nurturer with a hint of Sage")
- **Profile Summary Card**
- **Match Compatibility Indicators**

### `match_scores` table → Match Cards

- **6-Pillar Bar Chart** (spiritual, values, emotional, lifestyle, chemistry, physical)
- **Tier Badge** ("Soulmate Signal", "Highly Recommended", etc.)
- **Strengths & Growth Areas** lists

### `matches` table → Matches Dashboard

- **Match Summary Cards**
- **Shared Values Highlight**
- **"Start Pod" CTA button**

### `pod_sessions` table → Pod Interface

- **Scheduled Time Display** (integrated with Cal.com)
- **"Join Pod" button** (LiveKit video room)
- **Conversation Prompts** (theme, spiritual focus, icebreaker, questions)
- **Feedback Modal** (emotional tone selector + text input)

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account with project set up

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Installation

```bash
cd web
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm run start
```

### Type Checking

```bash
npm run type-check
```

## 📋 Implementation Roadmap

### ✅ Phase 1: Foundation (Completed)

- [x] Next.js 16 setup with TypeScript
- [x] Tailwind CSS configuration
- [x] Supabase client (browser + server + admin)
- [x] Authentication middleware
- [x] Core UI components library
- [x] Security migrations (consent, audit, safety)
- [x] Rate limiting middleware
- [x] Input validation with Zod
- [x] Landing page
- [x] Auth pages (signup, login)

### 🔄 Phase 2: Onboarding (In Progress)

- [ ] 6-step questionnaire component structure
- [ ] Progress indicator with encouraging messages
- [ ] Auto-save draft functionality
- [ ] Archetype assignment display
- [ ] Welcome to MatchPods page

### 📅 Phase 3: Matching (Next)

- [ ] Matches dashboard
- [ ] Match detail pages
- [ ] Compatibility breakdown charts
- [ ] Match filtering & sorting
- [ ] "Like/Pass" interaction

### 📅 Phase 4: Pods

- [ ] Cal.com scheduling integration
- [ ] LiveKit video room embed
- [ ] Conversation prompt display
- [ ] Post-pod feedback form
- [ ] Pod history tracking

### 📅 Phase 5: Profile & Settings

- [ ] User profile editing
- [ ] Photo upload
- [ ] Privacy settings
- [ ] Notification preferences
- [ ] Account deletion

## 🎯 UX Principles

### Emotional Warmth

Every interaction should feel:
- **Supportive**: "You're almost there 💫"
- **Encouraging**: "Beautiful! Let's keep going"
- **Faith-Centered**: "Trust the journey God has for you"
- **Never Rushed**: Gentle pace, no pressure

### Language Guidelines

✅ **Use**:
- "Your faith journey"
- "God-centered partnership"
- "Emotionally safe connection"
- "Spiritual alignment"

❌ **Avoid**:
- "Hot matches"
- "Swipe"
- "Hookup"
- Gamification language

### Progressive Disclosure

- Start with simple questions
- Build depth gradually
- Explain "why we ask" for sensitive questions
- Allow "skip for now" on optional fields

## 🛠️ Development Guidelines

### Component Patterns

```tsx
// Always use TypeScript
interface ComponentProps {
  required: string
  optional?: number
}

// Use client components sparingly
'use client'

// Prefer server components when possible
export default function ServerComponent() { ... }

// Use hooks for state
const { user, loading } = useAuth()

// Validate forms with Zod
const schema = z.object({ ... })
```

### Styling Conventions

```tsx
// Use cn() for conditional classes
<div className={cn(
  'base-classes',
  variant === 'primary' && 'primary-classes',
  className
)} />

// Mobile-first responsive
className="text-sm sm:text-base lg:text-lg"

// Use semantic color names
className="bg-primary-600 text-white"
```

### API Route Structure

```tsx
// app/api/matches/route.ts
import { createClient } from '@/lib/supabase/server'
import { withRateLimit } from '@/lib/rate-limiter'

export async function GET(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return withRateLimit(user.id, 'match-requests', async () => {
    // Your logic here
    return Response.json({ data: matches })
  })
}
```

## 🧪 Testing Checklist

Before deploying any feature:

- [ ] Works on mobile (375px width minimum)
- [ ] Keyboard navigation functional
- [ ] Screen reader announces correctly
- [ ] Loading states displayed
- [ ] Error states handled gracefully
- [ ] Forms validate on both client and server
- [ ] Rate limiting tested
- [ ] RLS policies verified

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zod](https://zod.dev/)

## 🙏 Faith & Purpose

> "Where digital design meets divine purpose."

This isn't just a dating app. It's a space where:
- Faith is the foundation
- Emotional safety is non-negotiable
- Every match is prayed over (literally - see onboarding blessing)
- God's timing is trusted

Build with excellence. Design with empathy. Deploy with prayer.

---

**Last Updated**: 2025-10-23
