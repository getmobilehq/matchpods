-- MatchPods Triggers and Functions
-- Automated behaviors and data validation

-- ============================================================================
-- 1. AUTO-UPDATE TIMESTAMPS
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION update_updated_at_column() IS 'Automatically updates updated_at timestamp on row modification';

-- Apply to all tables with updated_at column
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

-- ============================================================================
-- 2. VALIDATE AND NORMALIZE MATCH USERS
-- ============================================================================

CREATE OR REPLACE FUNCTION validate_and_normalize_match_users()
RETURNS TRIGGER AS $$
BEGIN
    -- Prevent self-matching
    IF NEW.user1_id = NEW.user2_id THEN
        RAISE EXCEPTION 'Cannot create match with same user';
    END IF;

    -- Ensure consistent ordering: user1_id < user2_id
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

COMMENT ON FUNCTION validate_and_normalize_match_users() IS 'Ensures match pairs are consistent and valid';

CREATE TRIGGER validate_match_users_trigger
    BEFORE INSERT OR UPDATE ON matches
    FOR EACH ROW
    EXECUTE FUNCTION validate_and_normalize_match_users();

-- ============================================================================
-- 3. AUTO-SET COMPLETED_AT FOR COMPATIBILITY PROFILES
-- ============================================================================

CREATE OR REPLACE FUNCTION set_compatibility_profile_completed()
RETURNS TRIGGER AS $$
BEGIN
    -- If all required fields are filled and completed_at is null, set it
    IF NEW.completed_at IS NULL AND
       NEW.faith_in_relationship IS NOT NULL AND
       NEW.life_purpose IS NOT NULL AND
       NEW.relationship_goals IS NOT NULL THEN
        NEW.completed_at = NOW();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION set_compatibility_profile_completed() IS 'Automatically sets completed_at when profile is complete';

CREATE TRIGGER set_compatibility_profile_completed_trigger
    BEFORE INSERT OR UPDATE ON compatibility_profiles
    FOR EACH ROW
    EXECUTE FUNCTION set_compatibility_profile_completed();

-- ============================================================================
-- 4. AUTO-SET POD COMPLETED_AT
-- ============================================================================

CREATE OR REPLACE FUNCTION set_pod_completed_at()
RETURNS TRIGGER AS $$
BEGIN
    -- When status changes to Completed, set completed_at
    IF NEW.status = 'Completed' AND OLD.status != 'Completed' AND NEW.completed_at IS NULL THEN
        NEW.completed_at = NOW();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION set_pod_completed_at() IS 'Automatically sets completed_at when pod status becomes Completed';

CREATE TRIGGER set_pod_completed_at_trigger
    BEFORE UPDATE ON pod_sessions
    FOR EACH ROW
    EXECUTE FUNCTION set_pod_completed_at();

-- ============================================================================
-- 5. VALIDATE POD SESSION USERS MATCH THE MATCH
-- ============================================================================

CREATE OR REPLACE FUNCTION validate_pod_session_users()
RETURNS TRIGGER AS $$
DECLARE
    match_user1 UUID;
    match_user2 UUID;
BEGIN
    -- Get the users from the match
    SELECT user1_id, user2_id INTO match_user1, match_user2
    FROM matches
    WHERE id = NEW.match_id;

    -- Ensure pod session users match the match users
    IF (NEW.user1_id != match_user1 OR NEW.user2_id != match_user2) THEN
        RAISE EXCEPTION 'Pod session users must match the associated match users';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION validate_pod_session_users() IS 'Ensures pod session users match the parent match';

CREATE TRIGGER validate_pod_session_users_trigger
    BEFORE INSERT OR UPDATE ON pod_sessions
    FOR EACH ROW
    EXECUTE FUNCTION validate_pod_session_users();

-- ============================================================================
-- 6. VALIDATE FEEDBACK USER IS IN POD
-- ============================================================================

CREATE OR REPLACE FUNCTION validate_feedback_user()
RETURNS TRIGGER AS $$
DECLARE
    pod_user1 UUID;
    pod_user2 UUID;
BEGIN
    -- Get the users from the pod session
    SELECT user1_id, user2_id INTO pod_user1, pod_user2
    FROM pod_sessions
    WHERE id = NEW.pod_session_id;

    -- Ensure feedback user is one of the pod participants
    IF NEW.user_id != pod_user1 AND NEW.user_id != pod_user2 THEN
        RAISE EXCEPTION 'Feedback user must be a participant in the pod session';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION validate_feedback_user() IS 'Ensures only pod participants can submit feedback';

CREATE TRIGGER validate_feedback_user_trigger
    BEFORE INSERT OR UPDATE ON pod_feedback
    FOR EACH ROW
    EXECUTE FUNCTION validate_feedback_user();

-- ============================================================================
-- 7. HELPER FUNCTION: GET USER'S MATCH PARTNER
-- ============================================================================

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

COMMENT ON FUNCTION get_match_partner(UUID, UUID) IS 'Returns the other user in a match given a user_id and match_id';

-- ============================================================================
-- 8. HELPER FUNCTION: CHECK IF USER IS IN MATCH
-- ============================================================================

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

COMMENT ON FUNCTION is_user_in_match(UUID, UUID) IS 'Checks if a user is a participant in a match';

-- ============================================================================
-- 9. FUNCTION: GET USER'S ACTIVE MATCHES
-- ============================================================================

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

COMMENT ON FUNCTION get_user_active_matches(UUID) IS 'Returns all active matches for a user with partner details';
