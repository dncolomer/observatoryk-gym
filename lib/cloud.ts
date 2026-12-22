import type { SupabaseClient } from "@supabase/supabase-js";
import { CATEGORY_LIFT, LIFT_CATEGORY, type SessionRecord } from "@/lib/types";

type GymRow = {
  id: string;
  exercise_id: string;
  category: string;
  exercise_title: string;
  duration_seconds: number;
  thinking_out_loud: boolean;
  talking_pct: number | null;
  completed_at: string;
  metadata: Record<string, unknown>;
};

export function rowToSession(row: GymRow): SessionRecord {
  const lift = CATEGORY_LIFT[row.category] ?? "systems";
  const sec = row.duration_seconds || 0;
  return {
    id: row.id,
    at: row.completed_at,
    lift,
    exerciseId: row.exercise_id,
    title: row.exercise_title,
    durationMin: Math.max(1, Math.round(sec / 60) || 1),
    durationSeconds: sec,
    rpe: 3,
    kind: "in-app",
    thinkingOutLoud: row.thinking_out_loud,
    talkingPct: row.talking_pct,
    synced: true,
  };
}

export async function insertSession(
  supabase: SupabaseClient,
  userId: string,
  record: SessionRecord,
): Promise<string | null> {
  const sec = record.durationSeconds ?? Math.round((record.durationMin || 1) * 60);
  const { data, error } = await supabase
    .from("gym_sessions")
    .insert({
      user_id: userId,
      exercise_id: record.exerciseId,
      category: LIFT_CATEGORY[record.lift],
      exercise_title: record.title,
      duration_seconds: sec,
      thinking_out_loud: Boolean(record.thinkingOutLoud),
      talking_pct: record.thinkingOutLoud ? (record.talkingPct ?? 0) : null,
      completed_at: record.at,
      metadata: { local_id: record.id, rpe: record.rpe },
    })
    .select("id")
    .single();
  if (error) return null;
  return data?.id ?? null;
}

export async function fetchSessions(supabase: SupabaseClient): Promise<SessionRecord[]> {
  const { data, error } = await supabase
    .from("gym_sessions")
    .select(
      "id, exercise_id, category, exercise_title, duration_seconds, thinking_out_loud, talking_pct, completed_at, metadata",
    )
    .order("completed_at", { ascending: false })
    .limit(200);
  if (error || !data) return [];
  return (data as GymRow[]).map(rowToSession);
}
