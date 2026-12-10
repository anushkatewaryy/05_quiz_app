document.addEventListener("DOMContentLoaded", () => {
  const quizContainer = document.getElementById("quiz-container");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const nextBtn = document.getElementById("next-btn");
  const resultContainer = document.getElementById("result-container");
  const scoreDisplay = document.getElementById("score");
  const restartBtn = document.getElementById("restart-btn");
  const startBtn = document.getElementById("start-btn");


const questions = [
  {
    question: "Which HTML element is used to create a hyperlink?",
    choice: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>",
  },
  {
    question: "Which CSS property controls the text size of an element?",
    choice: ["font-size", "text-style", "text-size", "font-weight"],
    answer: "font-size",
  },
  {
    question: "Which JavaScript method adds one or more elements to the end of an array?",
    choice: ["push()", "pop()", "shift()", "slice()"],
    answer: "push()",
  },
  {
    question: "What does `===` check for in JavaScript?",
    choice: [
      "Value only",
      "Type only",
      "Both value and type without coercion",
      "Reference equality only",
    ],
    answer: "Both value and type without coercion",
  },
  {
    question: "Which HTTP status code indicates that a resource was not found?",
    choice: ["200", "301", "404", "500"],
    answer: "404",
  },
];

let currentQuestionIndex = 0
let score = 0

startBtn.addEventListener('click', startQuiz)

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++
  if (currentQuestionIndex < questions.length) {
    showQuestion()
  }else{
    showResult()
  }
})

restartBtn.addEventListener('click' , () => {
  currentQuestionIndex = 0
  score = 0
  resultContainer.classList.add("hidden")
  choicesList.classList.remove("hidden")
  startQuiz()
})

function showResult(){
  questionContainer.classList.add("hidden")
  resultContainer.classList.remove("hidden")
  scoreDisplay.textContent = `${score} out of ${questions.length}`
}


function startQuiz () {
  startBtn.classList.add("hidden")
  questionContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");
  showQuestion()

  }
  function showQuestion() {
  nextBtn.classList.add("hidden");
  questionText.textContent = questions[currentQuestionIndex].question;
  choicesList.innerHTML = "";

  questions[currentQuestionIndex].choice.forEach((choice) => {
  const li = document.createElement("li");
  li.textContent = choice;
  li.addEventListener('click', () => selectAnswer(choice))
  choicesList.appendChild(li);
});

function selectAnswer(choice) {
  const correctAnswer = questions[currentQuestionIndex].answer
  if (choice === correctAnswer) {
  score++
}
nextBtn.classList.remove("hidden")

}

}



  

});