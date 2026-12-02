# FantasyLab8 – Sphinx's Riddle

## Laboratory 8 – Custom Hooks

### Project Description

Sphinx's Riddle is a mobile puzzle game developed with React Native and Expo. The player meets an ancient sphinx and must solve three riddles to survive.

Each riddle has a visual hint, a text hint, and a 30-second time limit. The player can continue to the next riddle only after giving the correct answer.

If the time expires, the sphinx devours the player with an animation and a sound effect.

## Features

- Three different riddles
- Visual and text hints
- Answer normalization using trim() and toLowerCase()
- Portrait and landscape layouts
- 30-second countdown for each riddle
- Green animation for correct answers
- Red shake animation for incorrect answers
- Sphinx attack animation and sound effect
- Victory and Game Over screens
- Restart game functionality

## Custom Hooks

| Hook | Description |
|---|---|
| useAnswerValidation | Normalizes and checks the player's answer. |
| useOrientation | Changes the screen layout based on device orientation. |
| useCountdown | Controls the time limit for each riddle. |
| useAnswerAnimation | Manages correct, incorrect, and Game Over animations. |

## Technologies Used

- React Native
- Expo
- TypeScript
- React Native Reanimated
- Expo Audio
- React Native Safe Area Context

## Project Structure

```
FantasyLab8/
├── assets/
│   ├── sphinx.png
│   ├── devoured.wav
│   ├── table.png
│   ├── piano.png
│   └── clock.png
├── data/
│  
