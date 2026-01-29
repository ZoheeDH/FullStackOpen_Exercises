import { calulateRating, parseExerciseArguments } from './utils';

interface Exercise {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercise = (dailyExercise: number[], target: number): Exercise => {
  const periodLength = dailyExercise.length;
  const trainingDays = dailyExercise.filter(day => day > 0).length;
  const totalTime = dailyExercise.reduce((sum, day) => sum + day, 0);
  const average = totalTime / periodLength;
  const success = average >= target;
  const { rating, ratingDescription } = calulateRating(average, target);

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average
  };
}

try {
  const { dailyExercise, target } = parseExerciseArguments(process.argv);
  console.log(calculateExercise(dailyExercise, target));
} catch (error: unknown) {
  let errorMessage = 'Something went wrong.';
  if (error instanceof Error) {
    errorMessage += ' Error: ' + error.message;
  }
  console.log(errorMessage);
}