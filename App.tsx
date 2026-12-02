
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PuzzleScreen from './screens/PuzzleScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <PuzzleScreen />
    </SafeAreaProvider>
  );
}
