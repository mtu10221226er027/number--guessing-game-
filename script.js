const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const feedback = document.getElementById("feedback");
const attemptsText = document.getElementById("attempts");
const bestText = document.getElementById("best");

let secretNumber;
let attempts;
let best = localStorage.getItem("guessGameBest") || null;
let gameOver = false;

function startGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  gameOver = false;

  attemptsText.textContent = "0";
  bestText.textContent = best || "-";
  feedback.textContent = "Make your first guess!";
  feedback.classList.remove("success");
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  guessInput.focus();
}

function checkGuess() {
  if (gameOver) return;

  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    feedback.textContent = "Please enter a number between 1 and 100.";
    return;
  }

  attempts++;
  attemptsText.textContent = attempts;

  if (guess === secretNumber) {
    feedback.textContent = `Correct! The number was ${secretNumber}.`;
    feedback.classList.add("success");
    gameOver = true;

    if (!best || attempts < Number(best)) {
      best = attempts;
      localStorage.setItem("guessGameBest", best);
      bestText.textContent = best;
    }

    guessInput.disabled = true;
    submitBtn.disabled = true;
  } else if (guess > secretNumber) {
    feedback.textContent = "Too high! Try again.";
  } else {
    feedback.textContent = "Too low! Try again.";
  }

  guessInput.select();
}

submitBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkGuess();
  }
});

resetBtn.addEventListener("click", startGame);

startGame();
