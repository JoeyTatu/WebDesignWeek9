// Hard-coded array of student names
const studentNames = ["Alice", "Ben", "Charlie", "Diana"];

document.getElementById("startBtn").addEventListener("click", function () {
    // Ask user for the student number (1–4)
    let choice = prompt("Enter a number (1–4) to see a student's name:");

    // Convert to index
    let index = parseInt(choice) - 1;

    const result = document.getElementById("result");

    // Check validity
    if (index >= 0 && index < studentNames.length) {
        const message = "Student " + choice + " is: " + studentNames[index];

        // Show on page
        result.textContent = message;

        // Also show alert popup
        alert(message);
    } else {
        const error = "Invalid choice. Please enter a number from 1 to 4.";

        // Show on page
        result.textContent = error;

        // Also show alert popup
        alert(error);
    }
});