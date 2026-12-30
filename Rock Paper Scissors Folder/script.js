
const choices = ["rock", "paper", "scissors"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};


// GET HTML ELEMENTS

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");

const playerEmoji = document.getElementById("playerEmoji");
const computerEmoji = document.getElementById("computerEmoji");

const resultDisplay = document.getElementById("resultDisplay");

const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

const resetButton = document.getElementById("resetButton");

const choiceButtons = document.querySelectorAll(".choice-button");


let playerScore = 0;
let computerScore = 0;


// PLAY GAME

function playGame(playerChoice) {

    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";


    // CHECK WINNER

    if (playerChoice === computerChoice) {

        result = "IT'S A TIE!";

    } else {

        switch (playerChoice) {

            case "rock":

                result = computerChoice === "scissors"
                    ? "YOU WIN!"
                    : "YOU LOSE!";

                break;


            case "paper":

                result = computerChoice === "rock"
                    ? "YOU WIN!"
                    : "YOU LOSE!";

                break;


            case "scissors":

                result = computerChoice === "paper"
                    ? "YOU WIN!"
                    : "YOU LOSE!";

                break;

        }

    }


    // DISPLAY CHOICES

    playerEmoji.textContent = emojis[playerChoice];

    computerEmoji.textContent = emojis[computerChoice];


    // DISPLAY CHOICE NAMES

    playerDisplay.textContent = playerChoice;

    computerDisplay.textContent = computerChoice;


    // DISPLAY RESULT

    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText", "redText");


    // UPDATE SCORE

    if (result === "YOU WIN!") {

        resultDisplay.classList.add("greenText");

        playerScore++;

        playerScoreDisplay.textContent = playerScore;

    } else if (result === "YOU LOSE!") {

        resultDisplay.classList.add("redText");

        computerScore++;

        computerScoreDisplay.textContent = computerScore;

    }

}


// CHOICE BUTTONS

choiceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);


        // HIGHLIGHT SELECTED WEAPON

        choiceButtons.forEach(function(item) {

            item.style.backgroundColor = "#eaf3f8";

            item.style.borderColor = "#b8d2df";

        });

        button.style.backgroundColor = "#d7eaf4";

        button.style.borderColor = "#658fa8";

    });

});


// RESET GAME

function resetGame() {

    playerScore = 0;

    computerScore = 0;


    // RESET SCORES

    playerScoreDisplay.textContent = 0;

    computerScoreDisplay.textContent = 0;


    // RESET EMOJIS

    playerEmoji.textContent = "😎";

    computerEmoji.textContent = "🤖";


    // RESET CHOICE NAMES

    playerDisplay.textContent = "Your choice";

    computerDisplay.textContent = "Computer choice";


    // RESET RESULT

    resultDisplay.textContent = "Make your move!";

    resultDisplay.classList.remove("greenText", "redText");


    // REMOVE WEAPON HIGHLIGHT

    choiceButtons.forEach(function(button) {

        button.style.backgroundColor = "#eaf3f8";

        button.style.borderColor = "#b8d2df";

    });

}


// RESET BUTTON

resetButton.addEventListener("click", resetGame);
