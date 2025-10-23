-- ============================================================================
-- Migration 4: Security Enhancements
-- Adds consent tracking, audit logs, and abuse prevention
-- ============================================================================

-- ============================================================================
-- 1. CONSENT MANAGEMENT
-- ============================================================================

-- Add consent fields to users table
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS consent_given_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS terms_version TEXT,
  ADD COLUMN IF NOT EXISTS privacy_policy_version TEXT;

-- Create consent logs table for GDPR compliance
CREATE TABLE IF NOT EXISTS consent_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  consent_type TEXT NOT NULL CHECK (consent_type IN ('terms', 'privacy', 'data_processing', 'marketing', 'matching')),
  consent_given BOOLEAN NOT NULL,
  version TEXT NOT NULL,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_consent_logs_user_id ON consent_logs(user_id);
CREATE INDEX idx_consent_logs_type ON consent_logs(consent_type);
CREATE INDEX idx_consent_logs_created_at ON consent_logs(created_at);

-- RLS for consent logs
ALTER TABLE consent_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own consent logs" ON consent_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own consent logs" ON consent_logs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- 2. ADMIN AUDIT TRAILS
-- ============================================================================

-- Add role column to users
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'user'
  CHECK (role IN ('user', 'moderator', 'admin'));

CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- Create admin audit logs
CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id UUID NOT NULL REFERENCES auth.users(id),
  action_type TEXT NOT NULL CHECK (action_type IN (
    'view_profile', 'edit_profile', 'create_match', 'edit_match', 'delete_match',
    'flag_user', 'unflag_user', 'ban_user', 'unban_user', 'view_safety_check',
    'moderate_content', 'access_admin_panel'
  )),
  target_user_id UUID REFERENCES auth.users(id),
  target_table TEXT,
  target_record_id UUID,
  action_details JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_admin_audit_admin_id ON admin_audit_logs(admin_user_id);
CREATE INDEX idx_admin_audit_target_user ON admin_audit_logs(target_user_id);
CREATE INDEX idx_admin_audit_action_type ON admin_audit_logs(action_type);
CREATE INDEX idx_admin_audit_created_at ON admin_audit_logs(created_at DESC);

-- RLS for audit logs (admin only)
ALTER TABLE admin_audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only admins can view audit logs" ON admin_audit_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('admin', 'moderator')
    )
  );

CREATE POLICY "Only admins can insert audit logs" ON admin_audit_logs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('admin', 'moderator')
    )
  );

-- ============================================================================
-- 3. SECURITY & ABUSE PREVENTION
-- ============================================================================

-- Add security flags to users
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS is_flagged BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS flag_reason TEXT,
  ADD COLUMN IF NOT EXISTS flagged_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS flagged_by UUID REFERENCES auth.users(id),
  ADD COLUMN IF NOT EXISTS is_banned BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS banned_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS banned_until TIMESTAMPTZ;

CREATE INDEX IF NOT EXISTS idx_users_flagged ON users(is_flagged) WHERE is_flagged = TRUE;
CREATE INDEX IF NOT EXISTS idx_users_banned ON users(is_banned) WHERE is_banned = TRUE;

-- Create security events table
CREATE TABLE IF NOT EXISTS security_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL CHECK (event_type IN (
    'excessive_requests', 'suspicious_login', 'failed_login_attempts',
    'reported_by_user', 'content_violation', 'spam_detected',
    'rate_limit_exceeded', 'unusual_activity'
  )),
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  details JSONB,
  ip_address INET,
  user_agent TEXT,
  resolved BOOLEAN DEFAULT FALSE,
  resolved_at TIMESTAMPTZ,
  resolved_by UUID REFERENCES auth.users(id),
  resolution_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_security_events_user_id ON security_events(user_id);
CREATE INDEX idx_security_events_type ON security_events(event_type);
CREATE INDEX idx_security_events_severity ON security_events(severity);
CREATE INDEX idx_security_events_resolved ON security_events(resolved) WHERE resolved = FALSE;
CREATE INDEX idx_security_events_created_at ON security_events(created_at DESC);

-- RLS for security events (admin only)
ALTER TABLE security_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Only admins can view security events" ON security_events
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('admin', 'moderator')
    )
  );

CREATE POLICY "System can insert security events" ON security_events
  FOR INSERT WITH CHECK (TRUE);

-- ============================================================================
-- 4. USER REPORTING SYSTEM
-- ============================================================================

CREATE TABLE IF NOT EXISTS user_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reported_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  report_type TEXT NOT NULL CHECK (report_type IN (
    'inappropriate_content', 'harassment', 'fake_profile', 'safety_concern',
    'spam', 'other'
  )),
  description TEXT NOT NULL,
  evidence JSONB, -- Screenshots, timestamps, etc.
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'resolved', 'dismissed')),
  reviewed_by UUID REFERENCES auth.users(id),
  reviewed_at TIMESTAMPTZ,
  resolution_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_user_reports_reporter ON user_reports(reporter_id);
CREATE INDEX idx_user_reports_reported_user ON user_reports(reported_user_id);
CREATE INDEX idx_user_reports_status ON user_reports(status);
CREATE INDEX idx_user_reports_created_at ON user_reports(created_at DESC);

-- Prevent duplicate reports (same user reporting same person within 24 hours)
CREATE UNIQUE INDEX idx_user_reports_unique ON user_reports(reporter_id, reported_user_id, created_at::date);

-- RLS for user reports
ALTER TABLE user_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reports" ON user_reports
  FOR SELECT USING (auth.uid() = reporter_id);

CREATE POLICY "Users can create reports" ON user_reports
  FOR INSERT WITH CHECK (auth.uid() = reporter_id);

CREATE POLICY "Admins can view all reports" ON user_reports
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role IN ('admin', 'moderator')
    )
  );

-- ============================================================================
-- 5. DATA DELETION REQUESTS (GDPR)
-- ============================================================================

CREATE TABLE IF NOT EXISTS data_deletion_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  deletion_type TEXT NOT NULL CHECK (deletion_type IN ('soft_delete', 'full_deletion')),
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  scheduled_deletion_date TIMESTAMPTZ, -- 30 days grace period
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'scheduled', 'completed', 'cancelled')),
  completed_at TIMESTAMPTZ,
  completed_by UUID REFERENCES auth.users(id)
);

CREATE INDEX idx_deletion_requests_user_id ON data_deletion_requests(user_id);
CREATE INDEX idx_deletion_requests_status ON data_deletion_requests(status);
CREATE INDEX idx_deletion_requests_scheduled_date ON data_deletion_requests(scheduled_deletion_date);

-- RLS for deletion requests
ALTER TABLE data_deletion_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own deletion requests" ON data_deletion_requests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create deletion requests" ON data_deletion_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage deletion requests" ON data_deletion_requests
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ============================================================================
-- 6. HELPER FUNCTIONS
-- ============================================================================

-- Function to log admin actions automatically
CREATE OR REPLACE FUNCTION log_admin_action(
  p_action_type TEXT,
  p_target_user_id UUID DEFAULT NULL,
  p_target_table TEXT DEFAULT NULL,
  p_target_record_id UUID DEFAULT NULL,
  p_action_details JSONB DEFAULT NULL
) RETURNS UUID AS $$
DECLARE
  v_log_id UUID;
BEGIN
  INSERT INTO admin_audit_logs (
    admin_user_id,
    action_type,
    target_user_id,
    target_table,
    target_record_id,
    action_details
  ) VALUES (
    auth.uid(),
    p_action_type,
    p_target_user_id,
    p_target_table,
    p_target_record_id,
    p_action_details
  ) RETURNING id INTO v_log_id;

  RETURN v_log_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to flag user
CREATE OR REPLACE FUNCTION flag_user(
  p_user_id UUID,
  p_reason TEXT
) RETURNS BOOLEAN AS $$
BEGIN
  UPDATE users
  SET
    is_flagged = TRUE,
    flag_reason = p_reason,
    flagged_at = NOW(),
    flagged_by = auth.uid()
  WHERE id = p_user_id;

  -- Log the action
  PERFORM log_admin_action('flag_user', p_user_id, 'users', p_user_id,
    jsonb_build_object('reason', p_reason));

  RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if user has valid consent
CREATE OR REPLACE FUNCTION has_valid_consent(p_user_id UUID, p_consent_type TEXT)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM consent_logs
    WHERE user_id = p_user_id
    AND consent_type = p_consent_type
    AND consent_given = TRUE
    ORDER BY created_at DESC
    LIMIT 1
  );
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 7. UPDATE TRIGGERS
-- ============================================================================

-- Trigger to auto-schedule deletion date (30 days grace period)
CREATE OR REPLACE FUNCTION set_deletion_schedule()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'pending' AND NEW.scheduled_deletion_date IS NULL THEN
    NEW.scheduled_deletion_date := NOW() + INTERVAL '30 days';
    NEW.status := 'scheduled';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_deletion_schedule
  BEFORE INSERT OR UPDATE ON data_deletion_requests
  FOR EACH ROW
  EXECUTE FUNCTION set_deletion_schedule();

-- ============================================================================
-- MIGRATION COMPLETE
-- ============================================================================

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
