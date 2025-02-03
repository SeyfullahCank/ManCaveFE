interface Workout {
  name: string;
  date: Date;
  details: WorkoutDetail[];
}

interface WorkoutDetail {
  exercise: string | null;
  set: string | number;
  repetition: string | number;
}

export type { Workout, WorkoutDetail };
