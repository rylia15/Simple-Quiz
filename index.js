const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const questions = [
  { question: "Which keyword declares a variable that can be reassigned? (A) const (B) let (C) class", answer: "B" },
  { question: "Which symbol is used for strict equality? (A) == (B) = (C) ===", answer: "C" },
  { question: "Which method adds an item to the end of an array? (A) push (B) pop (C) shift", answer: "A" },
  { question: "Which value represents no value? (A) true (B) null (C) 1", answer: "B" },
  { question: "Which keyword creates a class? (A) object (B) function (C) class", answer: "C" }
];

let score = 0;
let index = 0;

function askNext() {
  if (index === questions.length) {
    console.log(`\\nYour score: ${score}/${questions.length}`);
    console.log(score >= 3 ? "Good job!" : "Keep practicing!");
    rl.close();
    return;
  }
  const item = questions[index];
  rl.question(`\\n${index + 1}. ${item.question}\\nYour answer: `, answer => {
    if (answer.trim().toUpperCase() === item.answer) {
      console.log("Correct!");
      score++;
    } else {
      console.log(`Incorrect. Correct answer: ${item.answer}`);
    }
    index++;
    askNext();
  });
}

console.log("JavaScript Mini Quiz");
askNext();
