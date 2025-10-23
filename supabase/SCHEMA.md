# MatchPods Database Schema

## Overview
This document describes the PostgreSQL database schema for MatchPods, designed for Supabase.

---

## Tables

### 1. `users` (Extends Supabase auth.users)
User profile information extending Supabase authentication.

```sql
- id: uuid (PRIMARY KEY, references auth.users)
- name: text
- email: text (from auth.users)
- age: integer
- gender: text (Male, Female, Other)
- city: text
- country: text
- denomination: text
- created_at: timestamptz
- updated_at: timestamptz
```

**Relationships:**
- One-to-one with `compatibility_profiles`
- One-to-one with `archetype_assignments`
- One-to-many with `matches` (as user1 or user2)
- One-to-many with `pod_feedback`

---

### 2. `compatibility_profiles`
Detailed compatibility questionnaire responses.

```sql
- id: uuid (PRIMARY KEY)
- user_id: uuid (FOREIGN KEY -> users.id, UNIQUE)

-- Spiritual Life
- church_attendance: text
- prayer_frequency: text
- bible_study: text
- spiritual_growth_priority: integer (1-10)
- faith_in_relationship: text

-- Core Values
- core_values: text[] (array)
- life_purpose: text
- care_about_most: text

-- Emotional Compatibility
- love_language: text
- attachment_style: text
- conflict_resolution: text
- emotional_expression: text
- emotional_needs: text (nullable)

-- Lifestyle
- life_stage: text
- social_energy: text
- ideal_weekend: text
- fitness_importance: integer (1-10)

-- Communication & Chemistry
- communication_style: text
- humor_style: text
- intellectual_connection: integer (1-10)

-- Physical Preferences
- height_preference_min: integer (nullable, in cm)
- height_preference_max: integer (nullable, in cm)
- physical_attraction_importance: integer (1-10)

-- Dealbreakers & Relationship Vision
- dealbreakers: text[] (array)
- relationship_goals: text
- growth_areas: text
- ideal_partner: text

- completed_at: timestamptz (nullable)
- created_at: timestamptz
- updated_at: timestamptz
```

**Relationships:**
- One-to-one with `users`

---

### 3. `archetype_assignments`
User personality archetype assignments.

```sql
- id: uuid (PRIMARY KEY)
- user_id: uuid (FOREIGN KEY -> users.id, UNIQUE)
- primary_archetype: text (Visionary, Nurturer, Anchor, Flame, Encourager, Sage, Builder, Healer)
- secondary_archetype: text
- confidence: integer (0-100)
- assigned_at: timestamptz
- created_at: timestamptz
- updated_at: timestamptz
```

**Relationships:**
- One-to-one with `users`

---

### 4. `matches`
Match pairs between two users.

```sql
- id: uuid (PRIMARY KEY)
- user1_id: uuid (FOREIGN KEY -> users.id)
- user2_id: uuid (FOREIGN KEY -> users.id)
- status: text (Pending, Active, Completed, Declined)
- mutual_interest: boolean (default false)
- revealed_at: timestamptz (nullable)
- created_at: timestamptz
- updated_at: timestamptz

CONSTRAINT: user1_id < user2_id (ensures no duplicate pairs)
UNIQUE: (user1_id, user2_id)
```

**Relationships:**
- Many-to-one with `users` (user1)
- Many-to-one with `users` (user2)
- One-to-one with `match_scores`
- One-to-many with `pod_sessions`

---

### 5. `match_scores`
Detailed compatibility scores for matches.

```sql
- id: uuid (PRIMARY KEY)
- match_id: uuid (FOREIGN KEY -> matches.id, UNIQUE)
- user1_id: uuid (FOREIGN KEY -> users.id)
- user2_id: uuid (FOREIGN KEY -> users.id)

-- Pillar Scores
- spiritual_alignment: integer (out of 15)
- purpose_and_values: integer (out of 20)
- emotional_compatibility: integer (out of 20)
- lifestyle_fit: integer (out of 15)
- chemistry_and_communication: integer (out of 15)
- physical_preferences: integer (out of 15)

-- Total & Tier
- total_score: integer (out of 100)
- tier: text (Worth Exploring, Strong Compatibility, Highly Recommended, Soulmate Signal)

-- Metadata
- dealbreaker_conflict: boolean
- archetype_compatibility: text (Ideal, Compatible, Caution)
- match_rationale: text

- calculated_at: timestamptz
- created_at: timestamptz
- updated_at: timestamptz
```

**Relationships:**
- One-to-one with `matches`

---

### 6. `pod_sessions`
Guided video conversation sessions.

```sql
- id: uuid (PRIMARY KEY)
- match_id: uuid (FOREIGN KEY -> matches.id)
- user1_id: uuid (FOREIGN KEY -> users.id)
- user2_id: uuid (FOREIGN KEY -> users.id)
- pod_number: integer (1-5)

-- Scheduling
- scheduled_at: timestamptz (nullable)
- cal_com_event_id: text (nullable)
- livekit_room_name: text (nullable)

-- Status
- status: text (Scheduled, Completed, Cancelled, No Show)

-- Prompts (stored as JSONB)
- conversation_prompts: jsonb (array of strings)

- completed_at: timestamptz (nullable)
- created_at: timestamptz
- updated_at: timestamptz

UNIQUE: (match_id, pod_number)
```

**Relationships:**
- Many-to-one with `matches`
- One-to-many with `pod_feedback`

---

### 7. `pod_feedback`
User feedback after pod sessions.

```sql
- id: uuid (PRIMARY KEY)
- pod_session_id: uuid (FOREIGN KEY -> pod_sessions.id)
- user_id: uuid (FOREIGN KEY -> users.id)

-- Feedback
- rating: integer (1-5)
- felt_safe: boolean
- connection_level: text (Strong, Moderate, Weak, None)
- would_continue: boolean
- open_feedback: text (nullable)

-- Safety
- safety_flag: text (Safe, Review) (nullable)
- safety_reason: text (nullable)

- submitted_at: timestamptz
- created_at: timestamptz

UNIQUE: (pod_session_id, user_id) -- one feedback per user per session
```

**Relationships:**
- Many-to-one with `pod_sessions`
- Many-to-one with `users`

---

### 8. `safety_checks`
Safety monitoring log for flagged content.

```sql
- id: uuid (PRIMARY KEY)
- user_id: uuid (FOREIGN KEY -> users.id)
- content_type: text (questionnaire, feedback, message, profile)
- content_id: uuid (nullable, references related table)
- content_sample: text (first 500 chars for review)
- flag: text (Safe, Review)
- reason: text (nullable)
- severity: text (low, medium, high, critical)
- flagged_phrases: text[] (array, nullable)
- reviewed_by: uuid (nullable, FOREIGN KEY -> users.id for admin)
- reviewed_at: timestamptz (nullable)
- resolution: text (nullable)
- created_at: timestamptz
```

**Relationships:**
- Many-to-one with `users`

---

## Indexes

### Performance Indexes
```sql
-- User lookups
CREATE INDEX idx_users_email ON users(email);

-- Match lookups
CREATE INDEX idx_matches_user1 ON matches(user1_id);
CREATE INDEX idx_matches_user2 ON matches(user2_id);
CREATE INDEX idx_matches_status ON matches(status);

-- Pod session lookups
CREATE INDEX idx_pod_sessions_match ON pod_sessions(match_id);
CREATE INDEX idx_pod_sessions_status ON pod_sessions(status);

-- Safety monitoring
CREATE INDEX idx_safety_checks_user ON safety_checks(user_id);
CREATE INDEX idx_safety_checks_flag ON safety_checks(flag);
CREATE INDEX idx_safety_checks_severity ON safety_checks(severity);
CREATE INDEX idx_safety_checks_created ON safety_checks(created_at DESC);
```

---

## Row Level Security (RLS) Policies

### `users`
- **SELECT**: Users can only see their own profile
- **UPDATE**: Users can only update their own profile
- **DELETE**: Users can only delete their own profile

### `compatibility_profiles`
- **SELECT**: Users can only see their own compatibility profile
- **INSERT/UPDATE**: Users can only modify their own profile
- **DELETE**: Users can only delete their own profile

### `archetype_assignments`
- **SELECT**: Users can see their own archetype assignment
- **UPDATE/DELETE**: No direct user access (system only)

### `matches`
- **SELECT**: Users can see matches where they are user1 or user2
- **UPDATE**: Users can update status/interest for their matches
- **DELETE**: No user deletion (admin only)

### `match_scores`
- **SELECT**: Users can see scores for their matches
- **UPDATE/DELETE**: No user access (system only)

### `pod_sessions`
- **SELECT**: Users can see pod sessions for their matches
- **UPDATE**: Users can update their scheduled_at (limited)
- **DELETE**: No user deletion

### `pod_feedback`
- **SELECT**: Users can see their own feedback
- **INSERT**: Users can submit feedback for their pods
- **UPDATE**: Users can update their own feedback (within time window)
- **DELETE**: No user deletion

### `safety_checks`
- **SELECT**: Admin only
- **ALL**: No user access

---

## Triggers

### Auto-update timestamps
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
-- ... repeat for other tables
```

### Validate match users are different
```sql
CREATE OR REPLACE FUNCTION validate_match_users()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.user1_id = NEW.user2_id THEN
        RAISE EXCEPTION 'Cannot create match with same user';
    END IF;

    -- Ensure user1_id < user2_id
    IF NEW.user1_id > NEW.user2_id THEN
        DECLARE temp_id uuid;
        BEGIN
            temp_id := NEW.user1_id;
            NEW.user1_id := NEW.user2_id;
            NEW.user2_id := temp_id;
        END;
    END IF;

    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER validate_match_users_trigger BEFORE INSERT OR UPDATE ON matches
    FOR EACH ROW EXECUTE FUNCTION validate_match_users();
```

---

## Enums (as CHECK constraints or separate enum types)

We can use PostgreSQL enum types or CHECK constraints for the following:

- gender: Male, Female, Other
- denomination: Catholic, Protestant, Evangelical, Pentecostal, Orthodox, Non-Denominational, Other
- archetypes: Visionary, Nurturer, Anchor, Flame, Encourager, Sage, Builder, Healer
- match_status: Pending, Active, Completed, Declined
- match_tier: Worth Exploring, Strong Compatibility, Highly Recommended, Soulmate Signal
- pod_status: Scheduled, Completed, Cancelled, No Show
- safety_flag: Safe, Review
- severity: low, medium, high, critical

---

## Data Flow

1. User signs up → `users` table created (via Supabase auth)
2. User completes questionnaire → `compatibility_profiles` created
3. System assigns archetype → `archetype_assignments` created
4. System creates match → `matches` + `match_scores` created
5. System generates pods → 5 `pod_sessions` created
6. Users complete pod → `pod_feedback` created
7. Safety checks run → `safety_checks` created if flagged

---

## Backup & Data Export

Supabase provides:
- Automatic daily backups
- Point-in-time recovery
- Database dumps via `pg_dump`

All data is exportable as standard PostgreSQL dump.
