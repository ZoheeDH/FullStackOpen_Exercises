interface Rating {
  rating: number;
  ratingDescription: string;
}

export const calulateRating = (average: number, target: number): Rating => {
  const ratio = average / target;
  if (ratio >= 1) {
    return {
      rating: 3,
      ratingDescription: 'Great job, you met your target!'
    };
  } else if (ratio >= 0.65) {
    return {
      rating: 2,
      ratingDescription: 'Not too bad but could be better'
    };
  } else {
    return {
      rating: 1,
      ratingDescription: 'You need to work harder'
    };
  }
}

interface BmiValues {
  height: number;
  weight: number;
}

export const parseBmiArguments = (args: string[]): BmiValues => {
  if (args.length < 4) throw new Error('Not enough arguments');
  if (args.length > 4) throw new Error('Too many arguments');
  const height = Number(args[2]);
  const weight = Number(args[3]);

  if (isNaN(height) || isNaN(weight)) {
    throw new Error('Provided values were not numbers!');
  }
  if (height < 50 || height > 300) {
    throw new Error('It seems that the height value is not in centimeters.');
  }
  if (weight < 10 || weight > 500) {
    throw new Error('It seems that the weight value is not in kilograms.');
  }
    
  return {
    height,
    weight
  };
}

export const parseExerciseArguments = (args: string[]): { dailyExercise: number[], target: number } => {
  if (args.length < 4) throw new Error('Not enough arguments');
  const dailyExercise = args.slice(2, -1).map(Number);
  const target = args.slice(-1).map(Number)[0];

  if (dailyExercise.some(isNaN) || isNaN(target)) {
    throw new Error('Provided values were not numbers!');
  }

  return {
    dailyExercise,
    target
  };
}