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

COMMENT ON TABLE users IS 'User profile information extending Supabase authentication';

-- ============================================================================
-- 2. COMPATIBILITY PROFILES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS compatibility_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,

    -- Spiritual Life
    church_attendance TEXT NOT NULL CHECK (church_attendance IN ('Weekly', 'Monthly', 'Occasionally', 'Rarely')),
    prayer_frequency TEXT NOT NULL CHECK (prayer_frequency IN ('Multiple times daily', 'Daily', 'Weekly', 'Occasionally')),
    bible_study TEXT NOT NULL CHECK (bible_study IN ('Daily', 'Weekly', 'Monthly', 'Rarely')),
    spiritual_growth_priority INTEGER NOT NULL CHECK (spiritual_growth_priority BETWEEN 1 AND 10),
    faith_in_relationship TEXT NOT NULL,

    -- Core Values
    core_values TEXT[] NOT NULL,
    life_purpose TEXT NOT NULL,
    care_about_most TEXT NOT NULL,

    -- Emotional Compatibility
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

    -- Lifestyle
    life_stage TEXT NOT NULL CHECK (life_stage IN (
        'Early Career', 'Established Career', 'Entrepreneurial',
        'Transitioning', 'Sabbatical'
    )),
    social_energy TEXT NOT NULL CHECK (social_energy IN (
        'Highly Social', 'Balanced', 'Introverted', 'Selective'
    )),
    ideal_weekend TEXT NOT NULL,
    fitness_importance INTEGER NOT NULL CHECK (fitness_importance BETWEEN 1 AND 10),

    -- Communication & Chemistry
    communication_style TEXT NOT NULL CHECK (communication_style IN (
        'Thinker', 'Feeler', 'Doer', 'Visionary'
    )),
    humor_style TEXT NOT NULL CHECK (humor_style IN (
        'Witty', 'Playful', 'Dry', 'Slapstick', 'Sincere'
    )),
    intellectual_connection INTEGER NOT NULL CHECK (intellectual_connection BETWEEN 1 AND 10),

    -- Physical Preferences
    height_preference_min INTEGER CHECK (height_preference_min > 0),
    height_preference_max INTEGER CHECK (height_preference_max > 0 AND height_preference_max >= height_preference_min),
    physical_attraction_importance INTEGER NOT NULL CHECK (physical_attraction_importance BETWEEN 1 AND 10),

    -- Dealbreakers & Relationship Vision
    dealbreakers TEXT[] NOT NULL DEFAULT '{}',
    relationship_goals TEXT NOT NULL,
    growth_areas TEXT NOT NULL,
    ideal_partner TEXT NOT NULL,

    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE compatibility_profiles IS 'Detailed compatibility questionnaire responses for matching';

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

COMMENT ON TABLE archetype_assignments IS 'User personality archetype assignments based on compatibility profile';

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

    -- Ensure no self-matches
    CHECK (user1_id != user2_id),
    -- Ensure consistent ordering (user1_id < user2_id)
    CHECK (user1_id < user2_id),
    -- Unique pair
    UNIQUE (user1_id, user2_id)
);

COMMENT ON TABLE matches IS 'Match pairs between two users for pod sessions';

-- ============================================================================
-- 5. MATCH SCORES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS match_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL UNIQUE REFERENCES matches(id) ON DELETE CASCADE,
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Pillar Scores
    spiritual_alignment INTEGER NOT NULL CHECK (spiritual_alignment BETWEEN 0 AND 15),
    purpose_and_values INTEGER NOT NULL CHECK (purpose_and_values BETWEEN 0 AND 20),
    emotional_compatibility INTEGER NOT NULL CHECK (emotional_compatibility BETWEEN 0 AND 20),
    lifestyle_fit INTEGER NOT NULL CHECK (lifestyle_fit BETWEEN 0 AND 15),
    chemistry_and_communication INTEGER NOT NULL CHECK (chemistry_and_communication BETWEEN 0 AND 15),
    physical_preferences INTEGER NOT NULL CHECK (physical_preferences BETWEEN 0 AND 15),

    -- Total & Tier
    total_score INTEGER NOT NULL CHECK (total_score BETWEEN 0 AND 100),
    tier TEXT NOT NULL CHECK (tier IN (
        'Worth Exploring', 'Strong Compatibility',
        'Highly Recommended', 'Soulmate Signal'
    )),

    -- Metadata
    dealbreaker_conflict BOOLEAN NOT NULL DEFAULT FALSE,
    archetype_compatibility TEXT NOT NULL CHECK (archetype_compatibility IN (
        'Ideal', 'Compatible', 'Caution'
    )),
    match_rationale TEXT NOT NULL,

    calculated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE match_scores IS 'Detailed compatibility scores for matches across 6 pillars';

-- ============================================================================
-- 6. POD SESSIONS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS pod_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    pod_number INTEGER NOT NULL CHECK (pod_number BETWEEN 1 AND 5),

    -- Scheduling
    scheduled_at TIMESTAMPTZ,
    cal_com_event_id TEXT,
    livekit_room_name TEXT,

    -- Status
    status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN (
        'Scheduled', 'Completed', 'Cancelled', 'No Show'
    )),

    -- Prompts (stored as JSONB array)
    conversation_prompts JSONB NOT NULL DEFAULT '[]',

    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- One pod per number per match
    UNIQUE (match_id, pod_number)
);

COMMENT ON TABLE pod_sessions IS 'Guided video conversation sessions between matched users';

-- ============================================================================
-- 7. POD FEEDBACK TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS pod_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pod_session_id UUID NOT NULL REFERENCES pod_sessions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    -- Feedback
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    felt_safe BOOLEAN NOT NULL,
    connection_level TEXT NOT NULL CHECK (connection_level IN (
        'Strong', 'Moderate', 'Weak', 'None'
    )),
    would_continue BOOLEAN NOT NULL,
    open_feedback TEXT,

    -- Safety
    safety_flag TEXT CHECK (safety_flag IN ('Safe', 'Review')),
    safety_reason TEXT,

    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- One feedback per user per session
    UNIQUE (pod_session_id, user_id)
);

COMMENT ON TABLE pod_feedback IS 'User feedback after pod sessions for sentiment analysis';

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

COMMENT ON TABLE safety_checks IS 'Safety monitoring log for flagged content requiring review';

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- User lookups
CREATE INDEX idx_users_email ON users USING btree ((auth.users.email));

-- Match lookups
CREATE INDEX idx_matches_user1 ON matches(user1_id);
CREATE INDEX idx_matches_user2 ON matches(user2_id);
CREATE INDEX idx_matches_status ON matches(status);
CREATE INDEX idx_matches_created ON matches(created_at DESC);

-- Pod session lookups
CREATE INDEX idx_pod_sessions_match ON pod_sessions(match_id);
CREATE INDEX idx_pod_sessions_status ON pod_sessions(status);
CREATE INDEX idx_pod_sessions_scheduled ON pod_sessions(scheduled_at);

-- Feedback lookups
CREATE INDEX idx_pod_feedback_session ON pod_feedback(pod_session_id);
CREATE INDEX idx_pod_feedback_user ON pod_feedback(user_id);

-- Safety monitoring
CREATE INDEX idx_safety_checks_user ON safety_checks(user_id);
CREATE INDEX idx_safety_checks_flag ON safety_checks(flag);
CREATE INDEX idx_safety_checks_severity ON safety_checks(severity);
CREATE INDEX idx_safety_checks_created ON safety_checks(created_at DESC);
