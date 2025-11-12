// Utility function to show output on the page and in the console
function displayOutput(text) {
    document.getElementById("output").textContent = text;
    console.log(text);
}

// 1. Print all numbers from -100 to 0 using a for loop
function printNeg100to0() {
    let result = "";
    for (let i = -100; i <= 0; i++) {
        result += i + " ";
    }
    displayOutput(result);
}


// 2. Print all numbers from 100 to 0 using a while loop
function print100to0() {
    let result = "";
    let i = 100;
    while (i >= 0) {
        result += i + " ";
        i--;
    }
    displayOutput(result);
}

// 3. Print all even numbers between -10 and +10 using a for loop
function printEvenNeg10to10() {
    let result = "";
    for (let i = -10; i <= 10; i++) {
        if (i % 2 === 0) {
            result += i + " ";
        }
    }
    displayOutput(result);
}

// 4. Take in 2 numbers and print all numbers between them using a for loop
function printBetweenTwo() {
    let start = parseInt(prompt("Enter the first number:"));
    let end = parseInt(prompt("Enter the second number:"));
    let result = "";

    if (start <= end) {
        for (let i = start; i <= end; i++) {
            result += i + " ";
        }
    } else {
        for (let i = start; i >= end; i--) {
            result += i + " ";
        }
    }
    displayOutput(result);
}

// 5. Take in 3 numbers and use them to set start, end, and step in a for loop
function customLoop() {
    let start = parseInt(prompt("Enter start value:"));
    let end = parseInt(prompt("Enter end value:"));
    let step = parseInt(prompt("Enter step value:"));

    if (step === 0) {
        alert("Step value cannot be zero!");
        return;
    }

    let result = "";
    if (start < end) {
        for (let i = start; i <= end; i += step) {
            result += i + " ";
        }
    } else {
        for (let i = start; i >= end; i += step) {
            result += i + " ";
        }
    }
    displayOutput(result);
}

// 6. Calculate the sum of all numbers 1–10 using a for loop
function sum1to10() {
    let sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += i;
    }
    displayOutput("Sum of numbers 1–10 = " + sum);
}


// 7. Calculate sum of all even and odd numbers 1–100 using a for loop
function sumEvenOdd() {
    let evenSum = 0;
    let oddSum = 0;

    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) {
            evenSum += i;
        } else {
            oddSum += i;
        }
    }

    displayOutput("Sum of even numbers (1–100): " + evenSum +
        "\nSum of odd numbers (1–100): " + oddSum);
}

// 8. Take in 5 numbers from user and output their sum using a for loop
function sumOfFiveInputs() {
    let sum = 0;
    for (let i = 1; i <= 5; i++) {
        let num = parseFloat(prompt("Enter number " + i + ":"));
        sum += num;
    }
    displayOutput("Sum of the 5 entered numbers = " + sum);
}


// 9. Take in 2 numbers and raise the first to the power of the second using a loop
function powerOfNumbers() {
    let base = parseFloat(prompt("Enter the base number:"));
    let exponent = parseInt(prompt("Enter the exponent:"));
    let result = 1;

    // Use a for loop to calculate the power manually (no Math.pow)
    for (let i = 1; i <= exponent; i++) {
        result *= base;
    }

    displayOutput(base + " raised to the power of " + exponent + " = " + result);
}
