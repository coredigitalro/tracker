export type ExerciseSet = {
  id: string;
  weight: number;
  reps: number;
};

export type ExerciseEntry = {
  id: string;
  name: string;
  sets: ExerciseSet[];
};

export type WorkoutSession = {
  id: string;
  date: string; // yyyy-mm-dd
  type: "Sală" | "Box" | "Înot";
  exercises: ExerciseEntry[];
  note?: string;
};

export const COMMON_EXERCISES = [
  "Bench press",
  "Squat",
  "Deadlift",
  "Overhead press",
  "Pull-up",
  "Barbell row",
  "Lat pulldown",
  "Leg press",
  "Bicep curl",
  "Tricep pushdown",
  "Dumbbell shoulder press",
  "Leg curl",
];

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function fmtDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  const days = ["Dum", "Lun", "Mar", "Mie", "Joi", "Vin", "Sâm"];
  const months = [
    "ian", "feb", "mar", "apr", "mai", "iun",
    "iul", "aug", "sep", "oct", "nov", "dec",
  ];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`;
}

export function sessionVolume(s: WorkoutSession): number {
  return s.exercises.reduce(
    (sum, ex) =>
      sum + ex.sets.reduce((s2, set) => s2 + set.weight * set.reps, 0),
    0
  );
}

export function computeStreak(sessions: WorkoutSession[]): number {
  if (sessions.length === 0) return 0;
  const dates = new Set(sessions.map((s) => s.date));
  let streak = 0;
  const cursor = new Date();
  // If nothing logged today, streak counts back from yesterday
  if (!dates.has(todayISO())) {
    cursor.setDate(cursor.getDate() - 1);
  }
  for (;;) {
    const iso = cursor.toISOString().slice(0, 10);
    if (dates.has(iso)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
