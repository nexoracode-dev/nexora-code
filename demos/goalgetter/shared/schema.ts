export type Role = "volunteer" | "admin" | "organization";
export interface User { id: number; username: string; password: string; role: Role; name: string | null; email: string | null; university: string | null; created_at: string; }
export interface InsertUser { username: string; password: string; role?: Role; name?: string; email?: string; university?: string; }
export interface Volunteer { id: number; user_id: number; major: string | null; year: number | null; phone: string | null; }
export interface InsertVolunteer { user_id: number; major?: string; year?: number; phone?: string; }
export interface VolunteerProfile { id: number; volunteer_id: number; profile_completion_score: number; total_points: number; level: number; streak_days: number; longest_streak: number; hourly_goal: number; notifications_enabled: number; public_profile: number; last_active_at: string | null; updated_at: string; created_at: string; }
export interface InsertVolunteerProfile { volunteer_id: number; profile_completion_score?: number; total_points?: number; level?: number; }
export interface Organization { id: number; name_ar: string; name_en: string; logo: string | null; sector: string | null; website: string | null; contact_email: string | null; contact_phone: string | null; is_active: number; created_at: string; }
export interface Opportunity { id: number; title: string; description: string | null; organization: string | null; organization_id: number | null; category: string; location: string | null; start_date: string; end_date: string | null; required_hours: number; max_volunteers: number; skills_required: string[] | null; benefits: string[] | null; contact_email: string | null; contact_phone: string | null; is_active: number; created_at: string; participation_type: string; gender_requirement: string; education_level: string; attendance_mode: string; is_hajj_umrah_service: number; is_urgent: number; supports_disability: number; requires_interview: number; employee_benefits: string[] | null; organization_support: string[] | null; required_specialty: string; min_age: number; max_age: number; }
export interface InsertOpportunityApi { title: string; description?: string; organization?: string; organization_id?: number; category?: string; location?: string; start_date: string; end_date?: string; required_hours?: number; max_volunteers?: number; skills_required?: string[]; benefits?: string[]; contact_email?: string; contact_phone?: string; participation_type?: string; gender_requirement?: string; education_level?: string; attendance_mode?: string; is_hajj_umrah_service?: number; is_urgent?: number; supports_disability?: number; requires_interview?: number; employee_benefits?: string[]; organization_support?: string[]; required_specialty?: string; min_age?: number; max_age?: number; }
export type ApplicationStatus = "pending" | "accepted" | "rejected";
export interface Application { id: number; volunteer_id: number; opportunity_id: number; status: ApplicationStatus; applied_at: string; }
export interface InsertApplication { volunteer_id: number; opportunity_id: number; }
export type HourLogStatus = "pending" | "approved" | "rejected";
export interface HourLog { id: number; volunteer_id: number; opportunity_id: number | null; hours: number; date: string; status: HourLogStatus; description: string | null; created_at: string; }
export interface InsertHourLog { volunteer_id: number; opportunity_id?: number; hours: number; date: string; description?: string; }
export interface Certificate { id: number; volunteer_id: number; opportunity_id: number | null; title: string; issued_at: string; }
export interface InsertCertificate { volunteer_id: number; opportunity_id?: number; title: string; }
export type AchievementType = "hours_milestone" | "application_streak" | "certificate_earned" | "opportunity_completed" | "community_impact" | "skill_development" | "leadership" | "consistency";
export interface Achievement { id: number; name: string; description: string | null; type: AchievementType; criteria: string | null; icon: string | null; color: string | null; points: number; is_active: number; created_at: string; }
export interface StudentAchievement { id: number; volunteer_id: number; achievement_id: number; earned_at: string; progress: number; }
export interface InsertStudentAchievement { volunteer_id: number; achievement_id: number; progress?: number; }
export type GoalStatus = "active" | "completed" | "paused" | "archived";
export interface StudentGoal { id: number; volunteer_id: number; title: string; description: string | null; target_value: number; current_value: number; unit: string; target_date: string | null; status: GoalStatus; created_at: string; updated_at: string; }
export interface InsertStudentGoal { volunteer_id: number; title: string; description?: string; target_value: number; current_value?: number; unit: string; target_date?: string; status?: GoalStatus; }
export type ActivityType = "application_submitted" | "application_accepted" | "application_rejected" | "hours_logged" | "hours_approved" | "certificate_earned" | "goal_set" | "goal_completed" | "achievement_unlocked" | "opportunity_started" | "opportunity_completed";
export interface ActivityTimeline { id: number; volunteer_id: number; type: ActivityType; title: string; description: string | null; metadata: string | null; related_id: number | null; related_table: string | null; created_at: string; }
export interface InsertActivityTimeline { volunteer_id: number; type: ActivityType; title: string; description?: string; metadata?: string; related_id?: number; related_table?: string; }
export const insertUserSchema = {} as any;
