
// Find all the cards
const cards = document.querySelectorAll(".note-card");

// Load saved goals
cards.forEach(function(card) {

    const key = card.dataset.key;
    const savedGoals = JSON.parse(localStorage.getItem(key)) || [];

    savedGoals.forEach(function(goal) {
        addGoalToList(card, goal);
    });

});


// Add a new goal
cards.forEach(function(card) {

    const input = card.querySelector(".goal-input");
    const button = card.querySelector(".add-goal");

    button.addEventListener("click", function() {

        const goal = input.value.trim();

        if (goal === "") {
            return;
        }

        addGoalToList(card, goal);
        saveGoals(card);

        input.value = "";

    });

    // Press Enter to add a goal
    input.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            button.click();
        }

    });

});


// Add a goal to the list
function addGoalToList(card, goal) {

    const list = card.querySelector(".goal-list");

    const listItem = document.createElement("li");
    const goalText = document.createElement("span");
    const deleteButton = document.createElement("button");

    goalText.textContent = goal;

    deleteButton.textContent = "×";
    deleteButton.className = "delete-goal";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", "Delete goal");

    deleteButton.addEventListener("click", function() {

        listItem.remove();
        saveGoals(card);

    });

    listItem.appendChild(goalText);
    listItem.appendChild(deleteButton);

    list.appendChild(listItem);

}


// Save goals in the browser
function saveGoals(card) {

    const key = card.dataset.key;
    const listItems = card.querySelectorAll(".goal-list li");

    const goals = [];

    listItems.forEach(function(item) {

        const text = item.querySelector("span").textContent;
        goals.push(text);

    });

    localStorage.setItem(key, JSON.stringify(goals));

}


// Release and Let Go button
const releaseButton = document.getElementById("releaseButton");
const releaseCard = document.querySelector(".release-card");
const releaseText = document.getElementById("releaseText");

releaseButton.addEventListener("click", function() {

    if (releaseText.value.trim() === "") {
        return;
    }

    releaseCard.classList.add("fade-away");

    setTimeout(function() {

        releaseText.value = "";
        releaseCard.classList.remove("fade-away");

    }, 1000);

});
