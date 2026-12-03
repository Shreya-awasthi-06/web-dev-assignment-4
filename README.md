# Prompt Quizzer – JavaScript Console Quiz Game

A lightweight JavaScript quiz game built for **Web Dev I Lab Assignment 4** that runs directly inside the browser developer console using `prompt()` and `alert()`.

## Features
- Stores questions and answers in an array of objects (`quizQuestions`).
- Iterates through all questions sequentially using a `for` loop inside `runQuiz()`.
- Normalizes user input with `.toLowerCase()` and `.trim()` for case-insensitive, whitespace-safe matching.
- Handles prompt cancellation gracefully without runtime errors.
- Gives immediate feedback after every question and displays the final score at the end.

## How to Run
1. Open any webpage in Chrome, Edge, or Firefox (or open a blank tab via `about:blank`).
2. Open Developer Tools (`F12` or `Ctrl + Shift + I` on Windows / `Cmd + Option + I` on macOS).
3. Switch to the **Console** tab.
4. Copy the entire contents of `quiz.js`, paste it into the console, and press **Enter**.
5. To replay without refreshing the page, simply type `runQuiz()` in the console and press **Enter**.

## Files
- `quiz.js` – Core quiz data and game logic.
- `README.md` – Project overview and usage instructions.
