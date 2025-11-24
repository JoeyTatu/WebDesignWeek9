document.getElementById("q5Btn").addEventListener("click", function () {

    // Array of numbers
    let arr = [5, 10, 15, 20, 25];

    // Calculate sum and mean
    let sum = arr.reduce((a, b) => a + b, 0);
    let mean = sum / arr.length;

    // Prepare output
    let output = `Array: ${arr.join(", ")}<br>Sum: ${sum}<br>Mean: ${mean}`;

    // Display result
    alert(output.replace(/<br>/g, "\n"));
    document.getElementById("result").innerHTML = output;
});
