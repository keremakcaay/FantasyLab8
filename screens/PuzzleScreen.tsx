
import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  Keyboard,
  Image,
} from 'react-native';

import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAudioPlayer } from 'expo-audio';

import { puzzles } from '../data/puzzles';
import { useAnswerValidation } from '../hooks/useAnswerValidation';
import { useOrientation } from '../hooks/useOrientation';
import { useCountdown } from '../hooks/useCountdown';
import { useAnswerAnimation } from '../hooks/useAnswerAnimation';

const TIME_LIMIT = 30;

export default function PuzzleScreen() {
  const [currentPuzzle, setCurrentPuzzle] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Sound effect
  const player = useAudioPlayer(
    require('../assets/devoured.wav')
  );

  // Orientation custom hook
  const { isLandscape, height } = useOrientation();

  // Countdown custom hook
  const {
    timeLeft,
    isExpired,
    stop,
    reset,
  } = useCountdown(TIME_LIMIT);

  // Answer validation custom hook
  const {
    answer,
    setAnswer,
    result,
    validateAnswer,
    resetAnswer,
  } = useAnswerValidation();

  // Animation custom hook
  const {
    animatedStyle,
    sphinxStyle,
    playSuccess,
    playFailure,
    playDevoured,
    resetAnimation,
  } = useAnswerAnimation();

  const puzzle = puzzles[currentPuzzle];

  const gameOver =
    isExpired && !completed && result !== 'correct';

  // Play animation and sound when time expires
  useEffect(() => {
    if (!gameOver) {
      return;
    }

    let cancelled = false;

    Keyboard.dismiss();
    playDevoured();

    const playSound = async () => {
      try {
        await player.seekTo(0);

        if (!cancelled) {
          player.play();
        }
      } catch (error) {
        console.log('Audio error:', error);
      }
    };

    void playSound();

    return () => {
      cancelled = true;
      player.pause();
    };
  }, [gameOver, player]);

  // Check the player's answer
  const handleAnswer = () => {
    if (gameOver || completed || result === 'correct') {
      return;
    }

    const isCorrect = validateAnswer(puzzle.answers);

    if (isCorrect) {
      Keyboard.dismiss();
      playSuccess();
      stop();

      if (currentPuzzle === puzzles.length - 1) {
        setCompleted(true);
      }
    } else {
      playFailure();
    }
  };

  // Move to the next puzzle
  const nextPuzzle = () => {
    if (
      result !== 'correct' ||
      currentPuzzle >= puzzles.length - 1
    ) {
      return;
    }

    resetAnimation();
    setCurrentPuzzle(previous => previous + 1);
    resetAnswer();
    reset();
  };

  // Restart the game
  const restartGame = () => {
    player.pause();

    void player.seekTo(0).catch(error => {
      console.log('Audio reset error:', error);
    });

    resetAnimation();
    setCurrentPuzzle(0);
    setCompleted(false);
    resetAnswer();
    reset();
  };

  const timerColor =
    timeLeft <= 10 ? '#FF4444' : '#D4AF37';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>
          Sphinx's Riddle
        </Text>

        <View
          style={[
            styles.gameLayout,
            isLandscape
              ? styles.landscapeLayout
              : styles.portraitLayout,
          ]}
        >
          {/* Image Container */}
          <View
            style={[
              styles.imageContainer,
              isLandscape && styles.landscapeImages,
            ]}
          >
            {/* Animated Sphinx */}
            <Animated.Image
              source={require('../assets/sphinx.png')}
              style={[
                styles.image,
                isLandscape && {
                  width: Math.min(height * 0.45, 220),
                  height: Math.min(height * 0.45, 220),
                },
                sphinxStyle,
              ]}
              resizeMode="contain"
            />

            {/* Visual Hint */}
            {!gameOver && !completed && (
              <View style={styles.visualHintContainer}>
                <Text style={styles.visualHintTitle}>
                  VISUAL HINT
                </Text>

                <Image
                  source={puzzle.image}
                  style={styles.hintImage}
                  resizeMode="contain"
                  accessibilityLabel="Visual puzzle hint"
                />
              </View>
            )}
          </View>

          {/* Animated Question Container */}
          <Animated.View
            style={[
              styles.questionContainer,
              isLandscape
                ? styles.landscapeQuestion
                : styles.portraitQuestion,
              animatedStyle,
            ]}
          >
            {gameOver ? (
              <>
                <Text style={styles.gameOver}>
                  GAME OVER
                </Text>

                <Text style={styles.devoured}>
                  YOU HAVE BEEN DEVOURED!
                </Text>

                <Text style={styles.text}>
                  Your time has expired.
                  The sphinx has devoured you!
                </Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={restartGame}
                >
                  <Text style={styles.buttonText}>
                    Try Again
                  </Text>
                </Pressable>
              </>
            ) : completed ? (
              <>
                <Text style={styles.victory}>
                  VICTORY!
                </Text>

                <Text style={styles.text}>
                  You solved all three riddles.
                  The sphinx lets you pass!
                </Text>

                <Pressable
                  style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={restartGame}
                >
                  <Text style={styles.buttonText}>
                    Play Again
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                {/* Question Progress */}
                <Text style={styles.progress}>
                  Question {currentPuzzle + 1} / {puzzles.length}
                </Text>

                {/* Countdown Timer */}
                <Text
                  style={[
                    styles.timer,
                    { color: timerColor },
                  ]}
                >
                  Time Left: {timeLeft}s
                </Text>

                {/* Timer Progress Bar */}
                <View style={styles.timerBar}>
                  <View
                    style={[
                      styles.timerFill,
                      {
                        width: `${(timeLeft / TIME_LIMIT) * 100}%`,
                        backgroundColor: timerColor,
                      },
                    ]}
                  />
                </View>

                <Text style={styles.text}>
                  Greetings, mortal! You came here to meet your fate!
                </Text>

                {/* Puzzle Question */}
                <Text style={styles.question}>
                  {puzzle.question}
                </Text>

                {/* Text Hint */}
                <Text style={styles.hint}>
                  Hint: {puzzle.hint}
                </Text>

                {/* Answer Input */}
                <TextInput
                  style={styles.input}
                  placeholder="Your answer..."
                  placeholderTextColor="#999"
                  value={answer}
                  onChangeText={setAnswer}
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={result !== 'correct'}
                  onSubmitEditing={handleAnswer}
                  returnKeyType="done"
                />

                {/* Respond Button */}
                {result !== 'correct' && (
                  <Pressable
                    style={({ pressed }) => [
                      styles.button,
                      pressed && styles.buttonPressed,
                    ]}
                    onPress={handleAnswer}
                  >
                    <Text style={styles.buttonText}>
                      Respond!
                    </Text>
                  </Pressable>
                )}

                {/* Incorrect Answer */}
                {result === 'incorrect' && (
                  <Text style={styles.incorrect}>
                    Incorrect! Try again, mortal!
                  </Text>
                )}

                {/* Correct Answer */}
                {result === 'correct' && (
                  <>
                    <Text style={styles.correct}>
                      Correct answer!
                    </Text>

                    <Pressable
                      style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                      ]}
                      onPress={nextPuzzle}
                    >
                      <Text style={styles.buttonText}>
                        Next Riddle
                      </Text>
                    </Pressable>
                  </>
                )}
              </>
            )}
          </Animated.View>
        </View>

        {/* Current Orientation */}
        <Text style={styles.orientationText}>
          Orientation: {isLandscape ? 'Landscape' : 'Portrait'}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 32,
    color: '#D4AF37',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  gameLayout: {
    width: '100%',
    alignItems: 'center',
    gap: 15,
  },

  portraitLayout: {
    flexDirection: 'column',
  },

  landscapeLayout: {
    flexDirection: 'row-reverse',
  },

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  landscapeImages: {
    width: '40%',
  },

  image: {
    width: 180,
    height: 180,
  },

  visualHintContainer: {
    width: 180,
    maxWidth: '100%',
    backgroundColor: '#30343A',
    borderWidth: 1,
    borderColor: '#D4AF37',
    borderRadius: 12,
    padding: 8,
    alignItems: 'center',
  },

  visualHintTitle: {
    color: '#D4AF37',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 5,
  },

  hintImage: {
    width: '100%',
    height: 90,
    borderRadius: 8,
  },

  questionContainer: {
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    padding: 10,
  },

  portraitQuestion: {
    width: '100%',
  },

  landscapeQuestion: {
    flex: 1,
  },

  progress: {
    color: '#D4AF37',
    fontSize: 16,
    marginBottom: 10,
  },

  timer: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  timerBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#444444',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 15,
  },

  timerFill: {
    height: '100%',
    borderRadius: 5,
  },

  text: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },

  question: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  hint: {
    color: '#C4B28B',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    color: '#222222',
    padding: 15,
    borderRadius: 8,
    fontSize: 18,
    marginBottom: 15,
  },

  button: {
    width: '100%',
    backgroundColor: '#841584',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },

  buttonPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.97 }],
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  correct: {
    color: '#4ADE80',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  incorrect: {
    color: '#FF5555',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },

  victory: {
    color: '#D4AF37',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  gameOver: {
    color: '#FF3333',
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  devoured: {
    color: '#FF6666',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  orientationText: {
    color: '#888888',
    fontSize: 12,
    marginTop: 20,
  },
});
