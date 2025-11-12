function displayResult(text) {
    document.getElementById("result").textContent = text;
}

function playGame() {
    const choices = ["rock", "paper", "scissors"];
    let rounds = 3;
    let resultText = "";

    for (let round = 1; round <= rounds; round++) {
        let userChoice = prompt("Round " + round + ": Choose Rock, Paper, or Scissors").toLowerCase();

        if (!choices.includes(userChoice)) {
            alert("Invalid choice! Please enter Rock, Paper, or Scissors.");
            round--;
            continue;
        }

        // Computer changes choice each time
        let computerChoice = choices[Math.floor(Math.random() * 3)];
        resultText += `Round ${round}:\nYou chose ${userChoice}, computer chose ${computerChoice}.\n`;

        if (userChoice === computerChoice) {
            resultText += "It's a draw!\n\n";
        } else if (
            (userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")
        ) {
            resultText += "You win this round!\n\n";
            displayResult(resultText);
            alert("You won! Game over.");
            return;
        } else {
            resultText += "You lose this round.\n\n";
        }
    }

    resultText += "Game over! You didn’t win any round.";
    displayResult(resultText);
}
