function display(text) {
    document.getElementById("output").textContent = text;
}

function getResults() {
    let subjects = parseInt(prompt("How many subjects do you take?"));
    let total = 0;
    let marksList = "";

    for (let i = 1; i <= subjects; i++) {
        let mark = parseFloat(prompt("Enter mark for subject " + i + ":"));
        total += mark;
        marksList += `Subject ${i}: ${mark}\n`;
    }

    let average = total / subjects;
    let grade = "";

    if (average >= 90) grade = "A";
    else if (average >= 80) grade = "B";
    else if (average >= 70) grade = "C";
    else if (average >= 60) grade = "D";
    else if (average >= 50) grade = "E";
    else grade = "F";

    let output = `${marksList}\nAverage Mark: ${average.toFixed(2)}\nGrade: ${grade}`;
    display(output);
}
