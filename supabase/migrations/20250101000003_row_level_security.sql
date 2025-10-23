-- MatchPods Row Level Security (RLS) Policies
-- Ensures users can only access their own data and matched user data

-- ============================================================================
-- ENABLE RLS ON ALL TABLES
-- ============================================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE compatibility_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE archetype_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE pod_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE pod_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_checks ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 1. USERS TABLE POLICIES
-- ============================================================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
    ON users
    FOR SELECT
    USING (auth.uid() = id);

-- Users can view profiles of people they're matched with
CREATE POLICY "Users can view matched profiles"
    ON users
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM matches
            WHERE (user1_id = auth.uid() AND user2_id = users.id)
               OR (user2_id = auth.uid() AND user1_id = users.id)
        )
    );

-- Users can insert their own profile (during registration)
CREATE POLICY "Users can insert own profile"
    ON users
    FOR INSERT
    WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
    ON users
    FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Users can delete their own profile
CREATE POLICY "Users can delete own profile"
    ON users
    FOR DELETE
    USING (auth.uid() = id);

-- ============================================================================
-- 2. COMPATIBILITY PROFILES TABLE POLICIES
-- ============================================================================

-- Users can view their own compatibility profile
CREATE POLICY "Users can view own compatibility profile"
    ON compatibility_profiles
    FOR SELECT
    USING (auth.uid() = user_id);

-- Users can insert their own compatibility profile
CREATE POLICY "Users can insert own compatibility profile"
    ON compatibility_profiles
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Users can update their own compatibility profile
CREATE POLICY "Users can update own compatibility profile"
    ON compatibility_profiles
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Users can delete their own compatibility profile
CREATE POLICY "Users can delete own compatibility profile"
    ON compatibility_profiles
    FOR DELETE
    USING (auth.uid() = user_id);

-- ============================================================================
-- 3. ARCHETYPE ASSIGNMENTS TABLE POLICIES
-- ============================================================================

-- Users can view their own archetype assignment
CREATE POLICY "Users can view own archetype"
    ON archetype_assignments
    FOR SELECT
    USING (auth.uid() = user_id);

-- Users can view archetypes of matched partners
CREATE POLICY "Users can view matched archetypes"
    ON archetype_assignments
    FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM matches
            WHERE (user1_id = auth.uid() AND user2_id = archetype_assignments.user_id)
               OR (user2_id = auth.uid() AND user1_id = archetype_assignments.user_id)
        )
    );

-- Only system can insert/update archetype assignments (via service role)
-- No user-level INSERT/UPDATE/DELETE policies needed

-- ============================================================================
-- 4. MATCHES TABLE POLICIES
-- ============================================================================

-- Users can view their own matches
CREATE POLICY "Users can view own matches"
    ON matches
    FOR SELECT
    USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

-- System creates matches (no user INSERT policy)

-- Users can update their match status/interest
CREATE POLICY "Users can update own match interest"
    ON matches
    FOR UPDATE
    USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    )
    WITH CHECK (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

-- No DELETE policy - only admins can delete matches

-- ============================================================================
-- 5. MATCH SCORES TABLE POLICIES
-- ============================================================================

-- Users can view scores for their own matches
CREATE POLICY "Users can view own match scores"
    ON match_scores
    FOR SELECT
    USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

-- System creates/updates scores (no user INSERT/UPDATE policies)

-- ============================================================================
-- 6. POD SESSIONS TABLE POLICIES
-- ============================================================================

-- Users can view pod sessions for their matches
CREATE POLICY "Users can view own pod sessions"
    ON pod_sessions
    FOR SELECT
    USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

-- Users can update scheduling for their pod sessions (limited fields)
CREATE POLICY "Users can update pod scheduling"
    ON pod_sessions
    FOR UPDATE
    USING (
        auth.uid() = user1_id OR auth.uid() = user2_id
    )
    WITH CHECK (
        auth.uid() = user1_id OR auth.uid() = user2_id
    );

-- System creates pods (no user INSERT policy)
-- No DELETE policy

-- ============================================================================
-- 7. POD FEEDBACK TABLE POLICIES
-- ============================================================================

-- Users can view their own feedback
CREATE POLICY "Users can view own feedback"
    ON pod_feedback
    FOR SELECT
    USING (auth.uid() = user_id);

-- Users can insert feedback for their own pods
CREATE POLICY "Users can insert own feedback"
    ON pod_feedback
    FOR INSERT
    WITH CHECK (
        auth.uid() = user_id
        AND EXISTS (
            SELECT 1 FROM pod_sessions ps
            WHERE ps.id = pod_feedback.pod_session_id
            AND (ps.user1_id = auth.uid() OR ps.user2_id = auth.uid())
        )
    );

-- Users can update their own feedback (within reasonable time window)
CREATE POLICY "Users can update own feedback"
    ON pod_feedback
    FOR UPDATE
    USING (
        auth.uid() = user_id
        AND created_at > NOW() - INTERVAL '24 hours' -- Can edit within 24 hours
    )
    WITH CHECK (auth.uid() = user_id);

-- No DELETE policy

-- ============================================================================
-- 8. SAFETY CHECKS TABLE POLICIES
-- ============================================================================

-- Only admins/moderators can view safety checks
-- No user-level policies for safety_checks
-- Access via service role only

-- Optional: Create admin role check function
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1
        FROM users
        WHERE id = auth.uid()
        AND id IN (
            -- Add admin user IDs here or use a separate admin_users table
            SELECT user_id FROM admin_users WHERE user_id = auth.uid()
        )
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Admin view policy (optional, for future admin dashboard)
-- CREATE POLICY "Admins can view safety checks"
--     ON safety_checks
--     FOR SELECT
--     USING (is_admin());

-- ============================================================================
-- SERVICE ROLE BYPASS
-- ============================================================================

-- Service role can bypass RLS for system operations
-- This is configured in Supabase settings, not in SQL

-- ============================================================================
-- HELPER FUNCTION: Check if user can access match
-- ============================================================================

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

COMMENT ON FUNCTION can_user_access_match(UUID) IS 'Helper to check if authenticated user can access a match';
