# 🔧 MatchPods Database Migrations - Step by Step

Follow these instructions to set up your MatchPods database in Supabase.

---

## 📋 Prerequisites

1. Go to your Supabase dashboard: https://ylkurdulwdbmzzrxgofa.supabase.co
2. Navigate to **SQL Editor** (left sidebar)
3. You'll run 3 migrations in order

---

## 🚀 MIGRATION 1: Initial Schema (Tables & Indexes)

**What this does**: Creates all 8 core tables (users, compatibility_profiles, archetype_assignments, matches, match_scores, pod_sessions, pod_feedback, safety_checks)

**Steps**:
1. Click **"New Query"** in SQL Editor
2. Copy the SQL below
3. Paste into editor
4. Click **"Run"** or press `Cmd/Ctrl + Enter`
5. ✅ You should see "Success. No rows returned"

### SQL to Copy:

```sql
-- MatchPods Initial Schema
-- Creates all core tables for the spiritually intelligent matchmaking platform

-- ============================================================================
-- 1. USERS TABLE (Extends Supabase auth.users)
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 18 AND age <= 120),
    gender TEXT NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    denomination TEXT NOT NULL CHECK (denomination IN (
        'Catholic', 'Protestant', 'Evangelical', 'Pentecostal',
        'Orthodox', 'Non-Denominational', 'Other'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. COMPATIBILITY PROFILES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS compatibility_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    church_attendance TEXT NOT NULL CHECK (church_attendance IN ('Weekly', 'Monthly', 'Occasionally', 'Rarely')),
    prayer_frequency TEXT NOT NULL CHECK (prayer_frequency IN ('Multiple times daily', 'Daily', 'Weekly', 'Occasionally')),
    bible_study TEXT NOT NULL CHECK (bible_study IN ('Daily', 'Weekly', 'Monthly', 'Rarely')),
    spiritual_growth_priority INTEGER NOT NULL CHECK (spiritual_growth_priority BETWEEN 1 AND 10),
    faith_in_relationship TEXT NOT NULL,
    core_values TEXT[] NOT NULL,
    life_purpose TEXT NOT NULL,
    care_about_most TEXT NOT NULL,
    love_language TEXT NOT NULL CHECK (love_language IN (
        'Words of Affirmation', 'Quality Time', 'Receiving Gifts',
        'Acts of Service', 'Physical Touch'
    )),
    attachment_style TEXT NOT NULL CHECK (attachment_style IN (
        'Secure', 'Anxious', 'Avoidant', 'Fearful-Avoidant'
    )),
    conflict_resolution TEXT NOT NULL CHECK (conflict_resolution IN (
        'Direct', 'Reflective', 'Avoidant', 'Mediator-seeking'
    )),
    emotional_expression TEXT NOT NULL CHECK (emotional_expression IN (
        'Very Open', 'Moderately Open', 'Reserved', 'Private'
    )),
    emotional_needs TEXT,
    life_stage TEXT NOT NULL CHECK (life_stage IN (
        'Early Career', 'Established Career', 'Entrepreneurial',
        'Transitioning', 'Sabbatical'
    )),
    social_energy TEXT NOT NULL CHECK (social_energy IN (
        'Highly Social', 'Balanced', 'Introverted', 'Selective'
    )),
    ideal_weekend TEXT NOT NULL,
    fitness_importance INTEGER NOT NULL CHECK (fitness_importance BETWEEN 1 AND 10),
    communication_style TEXT NOT NULL CHECK (communication_style IN (
        'Thinker', 'Feeler', 'Doer', 'Visionary'
    )),
    humor_style TEXT NOT NULL CHECK (humor_style IN (
        'Witty', 'Playful', 'Dry', 'Slapstick', 'Sincere'
    )),
    intellectual_connection INTEGER NOT NULL CHECK (intellectual_connection BETWEEN 1 AND 10),
    height_preference_min INTEGER CHECK (height_preference_min > 0),
    height_preference_max INTEGER CHECK (height_preference_max > 0 AND height_preference_max >= height_preference_min),
    physical_attraction_importance INTEGER NOT NULL CHECK (physical_attraction_importance BETWEEN 1 AND 10),
    dealbreakers TEXT[] NOT NULL DEFAULT '{}',
    relationship_goals TEXT NOT NULL,
    growth_areas TEXT NOT NULL,
    ideal_partner TEXT NOT NULL,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. ARCHETYPE ASSIGNMENTS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS archetype_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    primary_archetype TEXT NOT NULL CHECK (primary_archetype IN (
        'Visionary', 'Nurturer', 'Anchor', 'Flame',
        'Encourager', 'Sage', 'Builder', 'Healer'
    )),
    secondary_archetype TEXT NOT NULL CHECK (secondary_archetype IN (
        'Visionary', 'Nurturer', 'Anchor', 'Flame',
        'Encourager', 'Sage', 'Builder', 'Healer'
    )),
    confidence INTEGER NOT NULL CHECK (confidence BETWEEN 0 AND 100),
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 4. MATCHES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS matches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN (
        'Pending', 'Active', 'Completed', 'Declined'
    )),
    mutual_interest BOOLEAN NOT NULL DEFAULT FALSE,
    revealed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (user1_id != user2_id),
    CHECK (user1_id < user2_id),
    UNIQUE (user1_id, user2_id)
);

-- ============================================================================
-- 5. MATCH SCORES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS match_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL UNIQUE REFERENCES matches(id) ON DELETE CASCADE,
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    spiritual_alignment INTEGER NOT NULL CHECK (spiritual_alignment BETWEEN 0 AND 15),
    purpose_and_values INTEGER NOT NULL CHECK (purpose_and_values BETWEEN 0 AND 20),
    emotional_compatibility INTEGER NOT NULL CHECK (emotional_compatibility BETWEEN 0 AND 20),
    lifestyle_fit INTEGER NOT NULL CHECK (lifestyle_fit BETWEEN 0 AND 15),
    chemistry_and_communication INTEGER NOT NULL CHECK (chemistry_and_communication BETWEEN 0 AND 15),
    physical_preferences INTEGER NOT NULL CHECK (physical_preferences BETWEEN 0 AND 15),
    total_score INTEGER NOT NULL CHECK (total_score BETWEEN 0 AND 100),
    tier TEXT NOT NULL CHECK (tier IN (
        'Worth Exploring', 'Strong Compatibility',
        'Highly Recommended', 'Soulmate Signal'
    )),
    dealbreaker_conflict BOOLEAN NOT NULL DEFAULT FALSE,
    archetype_compatibility TEXT NOT NULL CHECK (archetype_compatibility IN (
        'Ideal', 'Compatible', 'Caution'
    )),
    match_rationale TEXT NOT NULL,
    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 6. POD SESSIONS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS pod_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    pod_number INTEGER NOT NULL CHECK (pod_number BETWEEN 1 AND 5),
    scheduled_at TIMESTAMPTZ,
    cal_com_event_id TEXT,
    livekit_room_name TEXT,
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN (
        'Scheduled', 'Completed', 'Cancelled', 'No Show'
    )),
    conversation_prompts JSONB NOT NULL DEFAULT '[]',
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (match_id, pod_number)
);

-- ============================================================================
-- 7. POD FEEDBACK TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS pod_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pod_session_id UUID NOT NULL REFERENCES pod_sessions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    felt_safe BOOLEAN NOT NULL,
    connection_level TEXT NOT NULL CHECK (connection_level IN (
        'Strong', 'Moderate', 'Weak', 'None'
    )),
    would_continue BOOLEAN NOT NULL,
    open_feedback TEXT,
    safety_flag TEXT CHECK (safety_flag IN ('Safe', 'Review')),
    safety_reason TEXT,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (pod_session_id, user_id)
);

-- ============================================================================
-- 8. SAFETY CHECKS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS safety_checks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content_type TEXT NOT NULL CHECK (content_type IN (
        'questionnaire', 'feedback', 'message', 'profile'
    )),
    content_id UUID,
    content_sample TEXT NOT NULL,
    flag TEXT NOT NULL CHECK (flag IN ('Safe', 'Review')),
    reason TEXT,
    severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    flagged_phrases TEXT[] DEFAULT '{}',
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMPTZ,
    resolution TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX idx_matches_user1 ON matches(user1_id);
CREATE INDEX idx_matches_user2 ON matches(user2_id);
CREATE INDEX idx_matches_status ON matches(status);
CREATE INDEX idx_matches_created ON matches(created_at DESC);

CREATE INDEX idx_pod_sessions_match ON pod_sessions(match_id);
CREATE INDEX idx_pod_sessions_status ON pod_sessions(status);
CREATE INDEX idx_pod_sessions_scheduled ON pod_sessions(scheduled_at);

CREATE INDEX idx_pod_feedback_session ON pod_feedback(pod_session_id);
CREATE INDEX idx_pod_feedback_user ON pod_feedback(user_id);

CREATE INDEX idx_safety_checks_user ON safety_checks(user_id);
CREATE INDEX idx_safety_checks_flag ON safety_checks(flag);
CREATE INDEX idx_safety_checks_severity ON safety_checks(severity);
CREATE INDEX idx_safety_checks_created ON safety_checks(created_at DESC);
```

---

## 🔧 MIGRATION 2: Triggers & Functions

**What this does**: Auto-updates timestamps, validates data, creates helper functions

**Steps**:
1. Click **"New Query"** in SQL Editor
2. Copy the SQL below
3. Paste and run

### SQL to Copy:

```sql
-- Auto-update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_compatibility_profiles_updated_at
    BEFORE UPDATE ON compatibility_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_archetype_assignments_updated_at
    BEFORE UPDATE ON archetype_assignments
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_matches_updated_at
    BEFORE UPDATE ON matches
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_match_scores_updated_at
    BEFORE UPDATE ON match_scores
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pod_sessions_updated_at
    BEFORE UPDATE ON pod_sessions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Validate and normalize match users
CREATE OR REPLACE FUNCTION validate_and_normalize_match_users()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.user1_id = NEW.user2_id THEN
        RAISE EXCEPTION 'Cannot create match with same user';
    END IF;

    IF NEW.user1_id > NEW.user2_id THEN
        DECLARE
            temp_id UUID;
        BEGIN
            temp_id := NEW.user1_id;
            NEW.user1_id := NEW.user2_id;
            NEW.user2_id := temp_id;
        END;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER validate_match_users_trigger
    BEFORE INSERT OR UPDATE ON matches
    FOR EACH ROW
    EXECUTE FUNCTION validate_and_normalize_match_users();

-- Auto-set completed_at for compatibility profiles
CREATE OR REPLACE FUNCTION set_compatibility_profile_completed()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.completed_at IS NULL AND
       NEW.faith_in_relationship IS NOT NULL AND
       NEW.life_purpose IS NOT NULL AND
       NEW.relationship_goals IS NOT NULL THEN
        NEW.completed_at = NOW();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_compatibility_profile_completed_trigger
    BEFORE INSERT OR UPDATE ON compatibility_profiles
    FOR EACH ROW
    EXECUTE FUNCTION set_compatibility_profile_completed();

-- Auto-set pod completed_at
CREATE OR REPLACE FUNCTION set_pod_completed_at()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'Completed' AND OLD.status != 'Completed' AND NEW.completed_at IS NULL THEN
        NEW.completed_at = NOW();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_pod_completed_at_trigger
    BEFORE UPDATE ON pod_sessions
    FOR EACH ROW
    EXECUTE FUNCTION set_pod_completed_at();

-- Validate pod session users match the match
CREATE OR REPLACE FUNCTION validate_pod_session_users()
RETURNS TRIGGER AS $$
DECLARE
    match_user1 UUID;
    match_user2 UUID;
BEGIN
    SELECT user1_id, user2_id INTO match_user1, match_user2
    FROM matches
    WHERE id = NEW.match_id;

    IF (NEW.user1_id != match_user1 OR NEW.user2_id != match_user2) THEN
        RAISE EXCEPTION 'Pod session users must match the associated match users';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER validate_pod_session_users_trigger
    BEFORE INSERT OR UPDATE ON pod_sessions
    FOR EACH ROW
    EXECUTE FUNCTION validate_pod_session_users();

-- Validate feedback user is in pod
CREATE OR REPLACE FUNCTION validate_feedback_user()
RETURNS TRIGGER AS $$
DECLARE
    pod_user1 UUID;
    pod_user2 UUID;
BEGIN
    SELECT user1_id, user2_id INTO pod_user1, pod_user2
    FROM pod_sessions
    WHERE id = NEW.pod_session_id;

    IF NEW.user_id != pod_user1 AND NEW.user_id != pod_user2 THEN
        RAISE EXCEPTION 'Feedback user must be a participant in the pod session';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER validate_feedback_user_trigger
    BEFORE INSERT OR UPDATE ON pod_feedback
    FOR EACH ROW
    EXECUTE FUNCTION validate_feedback_user();

-- Helper function: Get match partner
CREATE OR REPLACE FUNCTION get_match_partner(p_user_id UUID, p_match_id UUID)
RETURNS UUID AS $$
DECLARE
    partner_id UUID;
BEGIN
    SELECT
        CASE
            WHEN user1_id = p_user_id THEN user2_id
            WHEN user2_id = p_user_id THEN user1_id
            ELSE NULL
        END INTO partner_id
    FROM matches
    WHERE id = p_match_id;

    RETURN partner_id;
END;
$$ LANGUAGE plpgsql STABLE;

-- Helper function: Check if user is in match
CREATE OR REPLACE FUNCTION is_user_in_match(p_user_id UUID, p_match_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    is_in_match BOOLEAN;
BEGIN
    SELECT EXISTS(
        SELECT 1
        FROM matches
        WHERE id = p_match_id
        AND (user1_id = p_user_id OR user2_id = p_user_id)
    ) INTO is_in_match;

    RETURN is_in_match;
END;
$$ LANGUAGE plpgsql STABLE;

-- Function: Get user's active matches
CREATE OR REPLACE FUNCTION get_user_active_matches(p_user_id UUID)
RETURNS TABLE(
    match_id UUID,
    partner_id UUID,
    partner_name TEXT,
    match_status TEXT,
    total_score INTEGER,
    tier TEXT,
    created_at TIMESTAMPTZ
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        m.id AS match_id,
        CASE
            WHEN m.user1_id = p_user_id THEN m.user2_id
            ELSE m.user1_id
        END AS partner_id,
        u.name AS partner_name,
        m.status AS match_status,
        ms.total_score,
        ms.tier,
        m.created_at
    FROM matches m
    INNER JOIN match_scores ms ON m.id = ms.match_id
    INNER JOIN users u ON (
        CASE
            WHEN m.user1_id = p_user_id THEN m.user2_id
            ELSE m.user1_id
        END = u.id
    )
    WHERE (m.user1_id = p_user_id OR m.user2_id = p_user_id)
    AND m.status IN ('Active', 'Pending')
    ORDER BY m.created_at DESC;
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;
```

---

## 🔒 MIGRATION 3: Row Level Security (RLS)

**What this does**: Ensures users can only access their own data + matched partner data

**Steps**:
1. Click **"New Query"** in SQL Editor
2. Copy the SQL below
3. Paste and run

### SQL to Copy:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE compatibility_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE archetype_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE pod_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE pod_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_checks ENABLE ROW LEVEL SECURITY;

-- USERS POLICIES
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can view matched profiles" ON users FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM matches
        WHERE (user1_id = auth.uid() AND user2_id = users.id)
           OR (user2_id = auth.uid() AND user1_id = users.id)
    )
);
CREATE POLICY "Users can insert own profile" ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can delete own profile" ON users FOR DELETE USING (auth.uid() = id);

-- COMPATIBILITY PROFILES POLICIES
CREATE POLICY "Users can view own compatibility profile" ON compatibility_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own compatibility profile" ON compatibility_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own compatibility profile" ON compatibility_profiles FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own compatibility profile" ON compatibility_profiles FOR DELETE USING (auth.uid() = user_id);

-- ARCHETYPE ASSIGNMENTS POLICIES
CREATE POLICY "Users can view own archetype" ON archetype_assignments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view matched archetypes" ON archetype_assignments FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM matches
        WHERE (user1_id = auth.uid() AND user2_id = archetype_assignments.user_id)
           OR (user2_id = auth.uid() AND user1_id = archetype_assignments.user_id)
    )
);

-- MATCHES POLICIES
CREATE POLICY "Users can view own matches" ON matches FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);
CREATE POLICY "Users can update own match interest" ON matches FOR UPDATE
    USING (auth.uid() = user1_id OR auth.uid() = user2_id)
    WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

-- MATCH SCORES POLICIES
CREATE POLICY "Users can view own match scores" ON match_scores FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- POD SESSIONS POLICIES
CREATE POLICY "Users can view own pod sessions" ON pod_sessions FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);
CREATE POLICY "Users can update pod scheduling" ON pod_sessions FOR UPDATE
    USING (auth.uid() = user1_id OR auth.uid() = user2_id)
    WITH CHECK (auth.uid() = user1_id OR auth.uid() = user2_id);

-- POD FEEDBACK POLICIES
CREATE POLICY "Users can view own feedback" ON pod_feedback FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own feedback" ON pod_feedback FOR INSERT WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (
        SELECT 1 FROM pod_sessions ps
        WHERE ps.id = pod_feedback.pod_session_id
        AND (ps.user1_id = auth.uid() OR ps.user2_id = auth.uid())
    )
);
CREATE POLICY "Users can update own feedback" ON pod_feedback FOR UPDATE
    USING (auth.uid() = user_id AND created_at > NOW() - INTERVAL '24 hours')
    WITH CHECK (auth.uid() = user_id);

-- Helper function
CREATE OR REPLACE FUNCTION can_user_access_match(p_match_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1
        FROM matches
        WHERE id = p_match_id
        AND (user1_id = auth.uid() OR user2_id = auth.uid())
    );
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;
```

---

## ✅ Verify Installation

After running all 3 migrations:

1. Go to **Table Editor** in Supabase
2. You should see these tables:
   - ✅ users
   - ✅ compatibility_profiles
   - ✅ archetype_assignments
   - ✅ matches
   - ✅ match_scores
   - ✅ pod_sessions
   - ✅ pod_feedback
   - ✅ safety_checks

3. Click on any table to see the schema

---

## 🎉 Done!

Your database is now ready. Next step: Get your service role key and test the connection!

See `supabase/DATABASE_SETUP.md` for full setup guide.
