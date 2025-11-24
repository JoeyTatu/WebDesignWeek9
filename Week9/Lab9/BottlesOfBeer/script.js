// Function to display output
function display(text) {
    document.getElementById("output").textContent = text;
}

// Prints all lyrics to "99 Bottles of Beer" using a loop
function singSong() {
    let lyrics = "";
    for (let i = 99; i >= 1; i--) {
        let next = i - 1;
        let bottleWord = i === 1 ? "bottle" : "bottles";
        let nextBottleWord = next === 1 ? "bottle" : "bottles";

        lyrics += `${i} ${bottleWord} of beer on the wall, ${i} ${bottleWord} of beer.\n`;
        if (i > 1) {
            lyrics += `Take one down and pass it around, ${next === 0 ? "no more" : next} ${nextBottleWord} of beer on the wall.\n\n`;
        } else {
            lyrics += "Take one down and pass it around, no more bottles of beer on the wall.\n\n";
        }
    }
    lyrics += "No more bottles of beer on the wall, no more bottles of beer.\nGo to the store and buy some more, 99 bottles of beer on the wall.";
    display(lyrics);
}
