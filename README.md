# Quiz App

A simple multiple-choice quiz web app built with HTML, CSS, and JavaScript.

## Features

- Start screen, question view, and final score screen
- Dynamic questions and four answer options per question
- Live score tracking and **Next Question** navigation
- Final score display (`X out of Y`)

## Project Files

- `index.html` — Page structure and quiz containers
- `styles.css` — Layout and `.hidden` visibility styling
- `script.js` — Questions data, score tracking, and button logic

## How to Run

1. Download or clone the project folder.
2. Open `index.html` in your browser (or use Live Server in VS Code).

## Editing Questions

Update the `questions` array in `script.js`:

```javascript
const questions = [
  {
    question: "Your question here?",
    choice: ["Option 1", "Option 2", "Option 3", "Option 4"],
    answer: "Option 1",
  },
];
