const form = document.querySelector("#guess-form");
const userNumber = document.querySelector("#user-number");
// Generate a random number between 0 and 10
const computerGuess = Math.floor(Math.random() * 11);
// state variable that persists between user interactions
let numOfGuesses = 0;
let resultString = document.querySelector("#result");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  // Prevent the page default of page reload when the form is submitted
  event.preventDefault();

  // Convert the user input string into a number - .value gets the actual value from the input
  const userGuess = Number(userNumber.value);

  numOfGuesses++;
  checkGuess(userGuess, computerGuess);
  // Resets the input back to empty after the submit event
  userNumber.value = "";
}

function checkGuess(userGuess, computerGuess) {
  if (userGuess > computerGuess) {
    resultString.textContent = "Your guess was higher, try again";
  } else if (userGuess < computerGuess) {
    resultString.textContent = "Your guess was lower, try again";
  } else {
    if (numOfGuesses === 1) {
      resultString.textContent = `You guessed correctly, the number was ${computerGuess}, it took you ${numOfGuesses} try!`;
    } else {
      resultString.textContent = `You guessed correctly, the number was ${computerGuess}, it took you ${numOfGuesses} tries!`;
    }

    form.removeEventListener("submit", handleSubmit);
  }
}
