# FantasyLab8 – Sphinx's Riddle

## Laboratory 8 – Custom Hooks

### Project Description

This project is a mobile puzzle game developed using React Native and Expo. The player meets an ancient sphinx and must answer three riddles to survive.

Each riddle includes a visual hint, a text hint, and a 30-second time limit. The player can move to the next question only after giving the correct answer.

If the time expires, the sphinx devours the player with an animation and a sound effect.

## Features

- Three different riddles
- Visual and text hints
- Answer normalization using trim() and toLowerCase()
- Portrait and landscape screen layouts
- 30-second countdown for each question
- Correct and incorrect answer animations
- Sphinx attack animation
- Game Over sound effect
- Victory and Game Over screens
- Restart game functionality

## Custom Hooks

| Custom Hook | Description |
|---|---|
| useAnswerValidation | Checks and normalizes player answers. |
| useOrientation | Detects screen orientation and changes the layout. |
| useCountdown | Manages the time limit for each question. |
| useAnswerAnimation | Controls success, failure, and Game Over animations. |

## Technologies Used

- React Native
- Expo
- TypeScript
- React Native Reanimated
- Expo Audio
- React Native Safe Area Context

## Installation

Clone the repository and install the dependencies:

```bash
npm install
```

Start the application:

```bash
npx expo start
```

For tunnel connection:

```bash
npx expo start --tunnel
```

Scan the QR code using Expo Go.

## Game Rules

1. Read the riddle and look at the visual hint.
2. Enter your answer within 30 seconds.
3. A correct answer unlocks the next riddle.
4. An incorrect answer triggers a failure animation.
5. If the time expires, the game ends.
6. Answer all three riddles to win.

## Author

Kerem Safa Akçay

Computer Engineering – VIZJA University

Laboratory 8 – Custom Hooks
