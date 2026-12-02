
import { useState } from 'react';

export function useAnswerValidation() {
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<
    'correct' | 'incorrect' | null
  >(null);

  const normalize = (text: string) => {
    return text.trim().toLowerCase();
  };

  const validateAnswer = (correctAnswers: string[]) => {
    const normalizedAnswer = normalize(answer);

    const isCorrect = correctAnswers.some(
      correctAnswer =>
        normalize(correctAnswer) === normalizedAnswer
    );

    setResult(isCorrect ? 'correct' : 'incorrect');

    return isCorrect;
  };

  const resetAnswer = () => {
    setAnswer('');
    setResult(null);
  };

  return {
    answer,
    setAnswer,
    result,
    validateAnswer,
    resetAnswer,
  };
}
