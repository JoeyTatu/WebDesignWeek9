document.getElementById("q1Btn").addEventListener("click", function () {

    let numSubjects = parseInt(prompt("How many subjects do you have?"));
    let results = [];

    for (let i = 0; i < numSubjects; i++) {
        let score = parseFloat(prompt(`Enter result for subject ${i + 1}:`));
        results.push(score);
    }

    let sum = results.reduce((a, b) => a + b, 0);
    let average = sum / numSubjects;

    let output = "Your Results: " + results.join(", ");
    output += `<br>Average: ${average.toFixed(2)}`;

    alert(output.replace(/<br>/g, "\n"));
    document.getElementById("result").innerHTML = output;
});
