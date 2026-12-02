
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  interpolateColor,
  cancelAnimation,
} from 'react-native-reanimated';

export function useAnswerAnimation() {
  const scale = useSharedValue(1);
  const shake = useSharedValue(0);
  const flash = useSharedValue(0);
  const dragonScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: shake.value },
      { scale: scale.value },
    ],
    backgroundColor: interpolateColor(
      flash.value,
      [-1, 0, 1],
      ['#8B0000', '#25292e', '#14532D']
    ),
  }));

  const sphinxStyle = useAnimatedStyle(() => ({
    transform: [{ scale: dragonScale.value }],
  }));

  const playSuccess = () => {
    scale.value = withSequence(
      withTiming(1.05, { duration: 200 }),
      withTiming(1, { duration: 300 })
    );

    flash.value = withSequence(
      withTiming(1, { duration: 200 }),
      withTiming(0, { duration: 700 })
    );
  };

  const playFailure = () => {
    shake.value = withSequence(
      withTiming(-12, { duration: 60 }),
      withTiming(12, { duration: 60 }),
      withTiming(-12, { duration: 60 }),
      withTiming(12, { duration: 60 }),
      withTiming(0, { duration: 60 })
    );

    flash.value = withSequence(
      withTiming(-1, { duration: 150 }),
      withTiming(0, { duration: 600 })
    );
  };

  const playDevoured = () => {
    dragonScale.value = withSequence(
      withTiming(1.5, { duration: 600 }),
      withTiming(1, { duration: 400 })
    );

    flash.value = withTiming(-1, {
      duration: 800,
    });
  };

  const resetAnimation = () => {
    cancelAnimation(scale);
    cancelAnimation(shake);
    cancelAnimation(flash);
    cancelAnimation(dragonScale);

    scale.value = 1;
    shake.value = 0;
    flash.value = 0;
    dragonScale.value = 1;
  };

  return {
    animatedStyle,
    sphinxStyle,
    playSuccess,
    playFailure,
    playDevoured,
    resetAnimation,
  };
}
