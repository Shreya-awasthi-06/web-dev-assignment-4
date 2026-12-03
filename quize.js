// 1. Array of quiz question objects
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "Paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "Mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "Which programming language is used to make web pages interactive?",
    answer: "JavaScript"
  },
  {
    question: "Which keyword is used to declare a constant variable in JavaScript?",
    answer: "const"
  },
  {
    question: "How many days are in a leap year?",
    answer: "366"
  }
];

// 2. Main function to run the quiz
function runQuiz() {
  // Initialize score counter
  let score = 0;

  // Loop through each question in the array
  for (let i = 0; i < quizQuestions.length; i++) {
    // Prompt the user for input
    const userInput = prompt(
      `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
    );

    // Handle the case where the user clicks "Cancel"
    if (userInput === null) {
      alert(`Quiz cancelled. Your score so far: ${score} / ${quizQuestions.length}`);
      return;
    }

    // Normalize both inputs to ignore case and extra spaces
    const normalizedInput = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // Check the answer and give immediate feedback
    if (normalizedInput === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Display final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz
runQuiz();
