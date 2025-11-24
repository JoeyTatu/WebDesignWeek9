document.getElementById("q4Btn").addEventListener("click", function () {

    // Preset array
    let preset = [8, 3, 15, 22, 7, 1];

    // Determine the largest number
    let max = Math.max(...preset);

    // Prepare output
    let output = `Array: ${preset.join(", ")}<br>Largest number: ${max}`;

    // Display result
    alert(output.replace(/<br>/g, "\n"));
    document.getElementById("result").innerHTML = output;
});
