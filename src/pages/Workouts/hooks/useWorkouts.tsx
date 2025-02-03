import { useState } from 'react';
import { Workout } from '../types/workout-types';

function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([
    { name: 'Upper Body', date: new Date(), details: [] },
  ]);

  const updateWorkout = (workout: Workout) => {
    setWorkouts(workouts.map(x=>{
      if(x.name === workout.name)
      {
        return workout;
      }
      return x;
    }))
  }

  const addWorkout = (workout: Workout) => {
 
    setWorkouts([...workouts, workout]);
  };

  return { workouts, addWorkout, updateWorkout };
}

export default useWorkouts;
