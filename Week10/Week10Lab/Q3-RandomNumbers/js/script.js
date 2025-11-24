document.getElementById("q3Btn").addEventListener("click", function () {

    // Create an array of 5 random numbers (1–10)
    let nums = [];
    for (let i = 0; i < 5; i++) {
        nums.push(Math.floor(Math.random() * 10) + 1);
    }

    // Ask the user for their guess
    let guess = parseInt(prompt("Guess a number (1–10):"));
    let count = nums.filter(n => n === guess).length;

    // Prepare output
    let output = `Numbers: ${nums.join(", ")}<br>${guess} appears ${count} times.`;

    // Show result
    alert(output.replace(/<br>/g, "\n"));
    document.getElementById("result").innerHTML = output;
});
