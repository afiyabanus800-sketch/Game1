let randomNumber = Math.floor(Math.random() * 50) + 1;
let attempts = 5;

function checkGuess() {
    let guess = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");
    let attemptsText = document.getElementById("attempts");

    if (attempts <= 0) {
        message.innerHTML = "Game Over! The number was " + randomNumber;
        return;
    }

    attempts--;

    if (guess === randomNumber) {
        message.innerHTML = "🎉 Congratulations! You guessed the correct number.";
        attemptsText.innerHTML = "Attempts Left: " + attempts;
        document.querySelector("button").disabled = true;
    } else if (attempts === 0) {
        message.innerHTML = "❌ Sorry! You failed. The correct number was " + randomNumber;
        attemptsText.innerHTML = "Attempts Left: 0";
        document.querySelector("button").disabled = true;
    } else if (guess < randomNumber) {
        message.innerHTML = "Too low! Try again.";
        attemptsText.innerHTML = "Attempts Left: " + attempts;
    } else {
        message.innerHTML = "Too high! Try again.";
        attemptsText.innerHTML = "Attempts Left: " + attempts;
    }
}