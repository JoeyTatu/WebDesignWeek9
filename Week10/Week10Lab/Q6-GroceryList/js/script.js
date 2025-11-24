// Shared function to display the grocery list on screen
function displayGroceryList() {
    let groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];

    const ul = document.getElementById("groceryList");
    const result = document.getElementById("result");

    ul.innerHTML = "";

    if (groceryList.length === 0) {
        result.textContent = "No items in grocery list.";
        return;
    }

    result.textContent = "Your Grocery List:";

    groceryList.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
}


// Button: Modify Grocery List
document.getElementById("modifyBtn").addEventListener("click", function () {

    let groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];
    let done = false;

    while (!done) {

        let input = prompt(
            "Enter a command:\n" +
            "- add item (e.g. add tea)\n" +
            "- remove item (e.g. remove cereal)\n" +
            "- remove all\n" +
            "- show\n" +
            "- finish"
        );

        if (!input) continue;

        input = input.trim().toLowerCase();
        let parts = input.split(" ");
        let command = parts[0];
        let value = parts.slice(1).join(" ");


        // --- Add Item ---
        if (command === "add" && value) {
            groceryList.push(value);
            alert(`Added: ${value}`);

            // --- Remove Item ---
        } else if (command === "remove" && value && value !== "all") {
            let index = groceryList.indexOf(value);
            if (index >= 0) {
                groceryList.splice(index, 1);
                alert(`Removed: ${value}`);
            } else {
                alert(`Item not found: ${value}`);
            }

            // --- Remove All Items ---
        } else if (command === "remove" && value === "all") {

            let confirmClear = prompt(
                "This will remove all items from your grocery list.\nAre you sure? (yes/no)"
            );

            if (!confirmClear) continue;

            confirmClear = confirmClear.trim().toLowerCase();

            if (confirmClear === "yes") {
                groceryList = [];
                alert("All items removed.");
            } else {
                alert("Cancelled. No items were removed.");
            }

            // --- Show / View ---
        } else if (command === "show" || command === "view") {
            alert(
                groceryList.length === 0
                    ? "Grocery list is empty."
                    : "Grocery List:\n" + groceryList.join("\n")
            );

            // --- Finish / Exit / Quit / End ---
        } else if (["finish", "exit", "quit", "end"].includes(command)) {
            done = true;

            // --- Invalid command ---
        } else {
            alert("Invalid command. Try again.");
        }
    }

    // Save changes to LocalStorage
    localStorage.setItem("groceryList", JSON.stringify(groceryList));

    alert("Grocery list saved!");

    // Automatically update screen
    displayGroceryList();
});


// Button: Show Grocery List
document.getElementById("showBtn").addEventListener("click", displayGroceryList);
