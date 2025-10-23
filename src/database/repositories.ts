/**
 * MatchPods Database Repositories
 * Data access layer for Supabase PostgreSQL database
 */

import { supabase, getSupabaseAdmin } from '../config/supabase';
import {
  UserProfile,
  CompatibilityProfile,
  ArchetypeAssignment,
  Match,
  MatchScore,
  PodSession,
  PodFeedback,
  SafetyCheck
} from '../models/types';

// ============================================================================
// USER REPOSITORY
// ============================================================================

export class UserRepository {
  /**
   * Create a new user profile (called after auth.users creation)
   * Uses admin client to bypass RLS for system operation
   */
  static async create(profile: Omit<UserProfile, 'createdAt' | 'updatedAt'>): Promise<UserProfile | null> {
    const admin = getSupabaseAdmin();

    const { data, error } = await admin
      .from('users')
      .insert([{
        id: profile.id,
        name: profile.name,
        age: profile.age,
        gender: profile.gender,
        city: profile.location.city,
        country: profile.location.country,
        denomination: profile.denomination
      }])
      .select()
      .single();

    if (error) {
      console.error('Error creating user:', error);
      return null;
    }

    return this.mapToUserProfile(data);
  }

  /**
   * Get user by ID
   */
  static async getById(userId: string): Promise<UserProfile | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToUserProfile(data);
  }

  /**
   * Update user profile
   */
  static async update(userId: string, updates: Partial<UserProfile>): Promise<UserProfile | null> {
    const updateData: any = {};

    if (updates.name) updateData.name = updates.name;
    if (updates.age) updateData.age = updates.age;
    if (updates.gender) updateData.gender = updates.gender;
    if (updates.location) {
      updateData.city = updates.location.city;
      updateData.country = updates.location.country;
    }
    if (updates.denomination) updateData.denomination = updates.denomination;

    const { data, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToUserProfile(data);
  }

  /**
   * Delete user
   */
  static async delete(userId: string): Promise<boolean> {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId);

    return !error;
  }

  /**
   * Map database row to UserProfile
   */
  private static mapToUserProfile(data: any): UserProfile {
    return {
      id: data.id,
      name: data.name,
      email: data.email || '',
      age: data.age,
      gender: data.gender,
      location: {
        city: data.city,
        country: data.country
      },
      denomination: data.denomination,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at)
    };
  }
}

// ============================================================================
// COMPATIBILITY PROFILE REPOSITORY
// ============================================================================

export class CompatibilityProfileRepository {
  /**
   * Create compatibility profile
   * Uses admin client for system operations
   */
  static async create(profile: Omit<CompatibilityProfile, 'completedAt'>): Promise<CompatibilityProfile | null> {
    const admin = getSupabaseAdmin();

    const { data, error } = await admin
      .from('compatibility_profiles')
      .insert([{
        user_id: profile.userId,
        church_attendance: profile.churchAttendance,
        prayer_frequency: profile.prayerFrequency,
        bible_study: profile.bibleStudy,
        spiritual_growth_priority: profile.spiritualGrowthPriority,
        faith_in_relationship: profile.faithInRelationship,
        core_values: profile.coreValues,
        life_purpose: profile.lifePurpose,
        care_about_most: profile.careAboutMost,
        love_language: profile.loveLanguage,
        attachment_style: profile.attachmentStyle,
        conflict_resolution: profile.conflictResolution,
        emotional_expression: profile.emotionalExpression,
        emotional_needs: profile.emotionalNeeds,
        life_stage: profile.lifeStage,
        social_energy: profile.socialEnergy,
        ideal_weekend: profile.idealWeekend,
        fitness_importance: profile.fitnessImportance,
        communication_style: profile.communicationStyle,
        humor_style: profile.humorStyle,
        intellectual_connection: profile.intellectualConnection,
        height_preference_min: profile.heightPreference?.min,
        height_preference_max: profile.heightPreference?.max,
        physical_attraction_importance: profile.physicalAttractionImportance,
        dealbreakers: profile.dealbreakers,
        relationship_goals: profile.relationshipGoals,
        growth_areas: profile.growthAreas,
        ideal_partner: profile.idealPartner
      }])
      .select()
      .single();

    if (error) {
      console.error('Error creating compatibility profile:', error);
      return null;
    }

    return this.mapToCompatibilityProfile(data);
  }

  /**
   * Get compatibility profile by user ID
   */
  static async getByUserId(userId: string): Promise<CompatibilityProfile | null> {
    const { data, error } = await supabase
      .from('compatibility_profiles')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToCompatibilityProfile(data);
  }

  /**
   * Update compatibility profile
   */
  static async update(userId: string, updates: Partial<CompatibilityProfile>): Promise<CompatibilityProfile | null> {
    const updateData: any = {};

    // Map all fields (similar to create)
    if (updates.churchAttendance) updateData.church_attendance = updates.churchAttendance;
    if (updates.prayerFrequency) updateData.prayer_frequency = updates.prayerFrequency;
    // ... add more fields as needed

    const { data, error } = await supabase
      .from('compatibility_profiles')
      .update(updateData)
      .eq('user_id', userId)
      .select()
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToCompatibilityProfile(data);
  }

  /**
   * Map database row to CompatibilityProfile
   */
  private static mapToCompatibilityProfile(data: any): CompatibilityProfile {
    return {
      userId: data.user_id,
      churchAttendance: data.church_attendance,
      prayerFrequency: data.prayer_frequency,
      bibleStudy: data.bible_study,
      spiritualGrowthPriority: data.spiritual_growth_priority,
      faithInRelationship: data.faith_in_relationship,
      coreValues: data.core_values,
      lifePurpose: data.life_purpose,
      careAboutMost: data.care_about_most,
      loveLanguage: data.love_language,
      attachmentStyle: data.attachment_style,
      conflictResolution: data.conflict_resolution,
      emotionalExpression: data.emotional_expression,
      emotionalNeeds: data.emotional_needs,
      lifeStage: data.life_stage,
      socialEnergy: data.social_energy,
      idealWeekend: data.ideal_weekend,
      fitnessImportance: data.fitness_importance,
      communicationStyle: data.communication_style,
      humorStyle: data.humor_style,
      intellectualConnection: data.intellectual_connection,
      heightPreference: data.height_preference_min && data.height_preference_max ? {
        min: data.height_preference_min,
        max: data.height_preference_max
      } : undefined,
      physicalAttractionImportance: data.physical_attraction_importance,
      dealbreakers: data.dealbreakers || [],
      relationshipGoals: data.relationship_goals,
      growthAreas: data.growth_areas,
      idealPartner: data.ideal_partner,
      completedAt: data.completed_at ? new Date(data.completed_at) : undefined
    };
  }
}

// ============================================================================
// ARCHETYPE ASSIGNMENT REPOSITORY
// ============================================================================

export class ArchetypeAssignmentRepository {
  /**
   * Create archetype assignment (system operation)
   */
  static async create(assignment: Omit<ArchetypeAssignment, 'traits' | 'assignedAt'>): Promise<ArchetypeAssignment | null> {
    const admin = getSupabaseAdmin();

    const { data, error } = await admin
      .from('archetype_assignments')
      .insert([{
        user_id: assignment.userId,
        primary_archetype: assignment.primaryArchetype,
        secondary_archetype: assignment.secondaryArchetype,
        confidence: assignment.confidence
      }])
      .select()
      .single();

    if (error) {
      console.error('Error creating archetype assignment:', error);
      return null;
    }

    return this.mapToArchetypeAssignment(data);
  }

  /**
   * Get archetype assignment by user ID
   */
  static async getByUserId(userId: string): Promise<ArchetypeAssignment | null> {
    const { data, error } = await supabase
      .from('archetype_assignments')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToArchetypeAssignment(data);
  }

  /**
   * Map database row to ArchetypeAssignment
   */
  private static mapToArchetypeAssignment(data: any): ArchetypeAssignment {
    return {
      userId: data.user_id,
      primaryArchetype: data.primary_archetype,
      secondaryArchetype: data.secondary_archetype,
      traits: [], // Would need to populate from archetype definitions
      confidence: data.confidence,
      assignedAt: new Date(data.assigned_at)
    };
  }
}

// ============================================================================
// MATCH REPOSITORY
// ============================================================================

export class MatchRepository {
  /**
   * Create a match (system operation)
   */
  static async create(match: {
    user1Id: string;
    user2Id: string;
    score: MatchScore;
  }): Promise<{ match: Match; score: MatchScore } | null> {
    const admin = getSupabaseAdmin();

    // Normalize user order
    const [userId1, userId2] = match.user1Id < match.user2Id
      ? [match.user1Id, match.user2Id]
      : [match.user2Id, match.user1Id];

    // Insert match
    const { data: matchData, error: matchError } = await admin
      .from('matches')
      .insert([{
        user1_id: userId1,
        user2_id: userId2,
        status: 'Pending'
      }])
      .select()
      .single();

    if (matchError || !matchData) {
      console.error('Error creating match:', matchError);
      return null;
    }

    // Insert match score
    const { data: scoreData, error: scoreError } = await admin
      .from('match_scores')
      .insert([{
        match_id: matchData.id,
        user1_id: userId1,
        user2_id: userId2,
        spiritual_alignment: match.score.spiritualAlignment,
        purpose_and_values: match.score.purposeAndValues,
        emotional_compatibility: match.score.emotionalCompatibility,
        lifestyle_fit: match.score.lifestyleFit,
        chemistry_and_communication: match.score.chemistryAndCommunication,
        physical_preferences: match.score.physicalPreferences,
        total_score: match.score.totalScore,
        tier: match.score.tier,
        dealbreaker_conflict: match.score.dealbreakerConflict,
        archetype_compatibility: match.score.archetypeCompatibility,
        match_rationale: match.score.matchRationale
      }])
      .select()
      .single();

    if (scoreError || !scoreData) {
      console.error('Error creating match score:', scoreError);
      return null;
    }

    return {
      match: this.mapToMatch(matchData),
      score: this.mapToMatchScore(scoreData)
    };
  }

  /**
   * Get matches for a user
   */
  static async getByUserId(userId: string): Promise<Match[]> {
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
      .order('created_at', { ascending: false });

    if (error || !data) {
      return [];
    }

    return data.map(this.mapToMatch);
  }

  /**
   * Get match by ID
   */
  static async getById(matchId: string): Promise<Match | null> {
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .eq('id', matchId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToMatch(data);
  }

  /**
   * Update match status
   */
  static async updateStatus(matchId: string, status: string): Promise<Match | null> {
    const { data, error } = await supabase
      .from('matches')
      .update({ status })
      .eq('id', matchId)
      .select()
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToMatch(data);
  }

  /**
   * Get match score
   */
  static async getScore(matchId: string): Promise<MatchScore | null> {
    const { data, error } = await supabase
      .from('match_scores')
      .select('*')
      .eq('match_id', matchId)
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToMatchScore(data);
  }

  private static mapToMatch(data: any): Match {
    return {
      id: data.id,
      user1Id: data.user1_id,
      user2Id: data.user2_id,
      matchScore: {} as MatchScore, // Would need to fetch separately
      status: data.status,
      mutualInterest: data.mutual_interest,
      pods: [], // Would need to fetch separately
      createdAt: new Date(data.created_at),
      revealedAt: data.revealed_at ? new Date(data.revealed_at) : undefined
    };
  }

  private static mapToMatchScore(data: any): MatchScore {
    return {
      user1Id: data.user1_id,
      user2Id: data.user2_id,
      spiritualAlignment: data.spiritual_alignment,
      purposeAndValues: data.purpose_and_values,
      emotionalCompatibility: data.emotional_compatibility,
      lifestyleFit: data.lifestyle_fit,
      chemistryAndCommunication: data.chemistry_and_communication,
      physicalPreferences: data.physical_preferences,
      totalScore: data.total_score,
      tier: data.tier,
      dealbreakerConflict: data.dealbreaker_conflict,
      archetypeCompatibility: data.archetype_compatibility,
      matchRationale: data.match_rationale,
      calculatedAt: new Date(data.calculated_at)
    };
  }
}

// ============================================================================
// POD SESSION REPOSITORY
// ============================================================================

export class PodSessionRepository {
  /**
   * Create pod sessions for a match (system operation)
   */
  static async createForMatch(
    matchId: string,
    user1Id: string,
    user2Id: string,
    prompts: string[][]
  ): Promise<PodSession[]> {
    const admin = getSupabaseAdmin();

    const sessions = [];
    for (let i = 1; i <= 5; i++) {
      const { data, error } = await admin
        .from('pod_sessions')
        .insert([{
          match_id: matchId,
          user1_id: user1Id,
          user2_id: user2Id,
          pod_number: i,
          conversation_prompts: prompts[i - 1] || [],
          status: 'Scheduled'
        }])
        .select()
        .single();

      if (!error && data) {
        sessions.push(this.mapToPodSession(data));
      }
    }

    return sessions;
  }

  /**
   * Get pod sessions for a match
   */
  static async getByMatchId(matchId: string): Promise<PodSession[]> {
    const { data, error } = await supabase
      .from('pod_sessions')
      .select('*')
      .eq('match_id', matchId)
      .order('pod_number', { ascending: true });

    if (error || !data) {
      return [];
    }

    return data.map(this.mapToPodSession);
  }

  /**
   * Update pod session
   */
  static async update(sessionId: string, updates: Partial<PodSession>): Promise<PodSession | null> {
    const updateData: any = {};

    if (updates.scheduledAt) updateData.scheduled_at = updates.scheduledAt.toISOString();
    if (updates.status) updateData.status = updates.status;
    if (updates.calComEventId) updateData.cal_com_event_id = updates.calComEventId;
    if (updates.liveKitRoomName) updateData.livekit_room_name = updates.liveKitRoomName;
    if (updates.completedAt) updateData.completed_at = updates.completedAt.toISOString();

    const { data, error } = await supabase
      .from('pod_sessions')
      .update(updateData)
      .eq('id', sessionId)
      .select()
      .single();

    if (error || !data) {
      return null;
    }

    return this.mapToPodSession(data);
  }

  private static mapToPodSession(data: any): PodSession {
    return {
      id: data.id,
      matchId: data.match_id,
      user1Id: data.user1_id,
      user2Id: data.user2_id,
      podNumber: data.pod_number,
      scheduledAt: data.scheduled_at ? new Date(data.scheduled_at) : undefined,
      calComEventId: data.cal_com_event_id,
      liveKitRoomName: data.livekit_room_name,
      status: data.status,
      conversationPrompts: data.conversation_prompts || [],
      completedAt: data.completed_at ? new Date(data.completed_at) : undefined
    };
  }
}

// ============================================================================
// POD FEEDBACK REPOSITORY
// ============================================================================

export class PodFeedbackRepository {
  /**
   * Create pod feedback
   */
  static async create(feedback: Omit<PodFeedback, 'submittedAt'>): Promise<PodFeedback | null> {
    const { data, error } = await supabase
      .from('pod_feedback')
      .insert([{
        pod_session_id: feedback.podSessionId,
        user_id: feedback.userId,
        rating: feedback.rating,
        felt_safe: feedback.feltSafe,
        connection_level: feedback.connectionLevel,
        would_continue: feedback.wouldContinue,
        open_feedback: feedback.openFeedback,
        safety_flag: feedback.safetyFlag,
        safety_reason: feedback.safetyReason
      }])
      .select()
      .single();

    if (error) {
      console.error('Error creating pod feedback:', error);
      return null;
    }

    return this.mapToPodFeedback(data);
  }

  /**
   * Get feedback for a pod session
   */
  static async getByPodSessionId(sessionId: string): Promise<PodFeedback[]> {
    const { data, error } = await supabase
      .from('pod_feedback')
      .select('*')
      .eq('pod_session_id', sessionId);

    if (error || !data) {
      return [];
    }

    return data.map(this.mapToPodFeedback);
  }

  private static mapToPodFeedback(data: any): PodFeedback {
    return {
      podSessionId: data.pod_session_id,
      userId: data.user_id,
      rating: data.rating,
      feltSafe: data.felt_safe,
      connectionLevel: data.connection_level,
      wouldContinue: data.would_continue,
      openFeedback: data.open_feedback,
      safetyFlag: data.safety_flag,
      safetyReason: data.safety_reason,
      submittedAt: new Date(data.submitted_at)
    };
  }
}

// ============================================================================
// SAFETY CHECK REPOSITORY
// ============================================================================

export class SafetyCheckRepository {
  /**
   * Create safety check (system operation)
   */
  static async create(check: Omit<SafetyCheck, 'reviewedAt'>): Promise<SafetyCheck | null> {
    const admin = getSupabaseAdmin();

    const { data, error } = await admin
      .from('safety_checks')
      .insert([{
        user_id: check.userId,
        content: check.content,
        flag: check.flag,
        reason: check.reason
      }])
      .select()
      .single();

    if (error) {
      console.error('Error creating safety check:', error);
      return null;
    }

    return this.mapToSafetyCheck(data);
  }

  /**
   * Get flagged safety checks for review
   */
  static async getFlagged(limit = 50): Promise<SafetyCheck[]> {
    const admin = getSupabaseAdmin();

    const { data, error } = await admin
      .from('safety_checks')
      .select('*')
      .eq('flag', 'Review')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !data) {
      return [];
    }

    return data.map(this.mapToSafetyCheck);
  }

  private static mapToSafetyCheck(data: any): SafetyCheck {
    return {
      userId: data.user_id,
      content: data.content,
      flag: data.flag,
      reason: data.reason,
      reviewedAt: new Date(data.created_at)
    };
  }
}
