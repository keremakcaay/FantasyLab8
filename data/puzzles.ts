
import { ImageSourcePropType } from 'react-native';

export type Puzzle = {
  id: number;
  question: string;
  answers: string[];
  hint: string;
  image: ImageSourcePropType;
};

export const puzzles: Puzzle[] = [
  {
    id: 1,
    question: 'What has four legs but cannot walk?',
    answers: ['table', 'a table'],
    hint: 'You can put your food on it.',
    image: require('../assets/table.png'),
  },
  {
    id: 2,
    question: 'What has keys but cannot open locks?',
    answers: ['piano', 'a piano'],
    hint: 'It is a musical instrument.',
    image: require('../assets/piano.png'),
  },
  {
    id: 3,
    question: 'What has a face and two hands but no arms or legs?',
    answers: ['clock', 'a clock'],
    hint: 'It tells you the time.',
    image: require('../assets/clock.png'),
  },
];
