document.getElementById("q2Btn").addEventListener("click", function () {

    const choices = ["rock", "paper", "scissors"];
    let userGuesses = [];
    let computerGuesses = [];
    let results = [];

    let userWins = 0;
    let rounds = 0;
    const maxRounds = 5;

    while (rounds < maxRounds && userWins < 3) {

        let guess = prompt(`Round ${rounds + 1} of ${maxRounds}\nEnter rock, paper, or scissors:`);

        if (!guess) {
            alert("Please enter something.");
            continue;
        }

        guess = guess.toLowerCase();

        // Validate input
        if (!choices.includes(guess)) {
            alert("Invalid choice, try again.");
            continue;     // Do NOT count invalid input as a round
        }

        let computer = choices[Math.floor(Math.random() * 3)];

        userGuesses.push(guess);
        computerGuesses.push(computer);

        let result = "";

        if (guess === computer) {
            result = "Tie";
        } else if (
            (guess === "rock" && computer === "scissors") ||
            (guess === "paper" && computer === "rock") ||
            (guess === "scissors" && computer === "paper")
        ) {
            result = "Win";
            userWins++;
        } else {
            result = "Lose";
        }

        results.push(result);

        rounds++;  // Only increment AFTER a valid round
    }

    // Build output
    let output = "<strong>Rock Paper Scissors Results</strong><br><br>";

    for (let i = 0; i < userGuesses.length; i++) {
        output += `Round ${i + 1}: You chose <strong>${userGuesses[i]}</strong>, `
            + `computer chose <strong>${computerGuesses[i]}</strong> — `
            + `<strong>${results[i]}</strong><br>`;
    }

    output += `<br>Total Wins: ${userWins}<br>`;
    output += `Game ended after ${rounds} valid rounds.`;

    // Display on page
    document.getElementById("result").innerHTML = output;

    // Alert version (remove HTML tags)
    alert(output.replace(/<br>/g, "\n").replace(/<[^>]+>/g, ""));
});
