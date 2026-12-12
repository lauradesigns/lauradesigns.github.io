
const questions = [
    {
        question: "What date is Christmas Day?",
        answers: ["24th December", "25th December", "26th December", "31st December"],
        correct: 1
    },
    {
        question: "What colour is Rudolph's nose?",
        answers: ["Blue", "Green", "Red", "Yellow"],
        correct: 2
    },
    {
        question: "What do people traditionally put on top of a Christmas tree?",
        answers: ["A bell", "A star", "A present", "A snowman"],
        correct: 1
    },
    {
        question: "Which country is famous for starting the Christmas tree tradition?",
        answers: ["France", "Germany", "Italy", "Spain"],
        correct: 1
    },
    {
        question: "What is traditionally hidden inside a Christmas pudding?",
        answers: ["A coin", "A button", "A ring", "A key"],
        correct: 0
    },
    {
        question: "What are Santa's helpers called?",
        answers: ["Fairies", "Elves", "Goblins", "Dwarfs"],
        correct: 1
    },
    {
        question: "Which plant is associated with Christmas kissing?",
        answers: ["Rose", "Holly", "Mistletoe", "Ivy"],
        correct: 2
    },
    {
        question: "How many reindeer pull Santa's sleigh in the famous poem?",
        answers: ["Six", "Seven", "Eight", "Nine"],
        correct: 2
    },
    {
        question: "What is the name of the snowman in the famous Christmas song?",
        answers: ["Frosty", "Jack", "Snowy", "Charlie"],
        correct: 0
    },
    {
        question: "Which drink is traditionally associated with Christmas?",
        answers: ["Lemonade", "Eggnog", "Iced tea", "Orange juice"],
        correct: 1
    }
];

let currentQuestion = 0;

const questionNumber = document.getElementById("question-number");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");

const quiz = document.getElementById("quiz");
const finalMessage = document.getElementById("final-message");

function showQuestion() {

    const question = questions[currentQuestion];

    questionNumber.textContent = currentQuestion + 1;
    questionElement.textContent = question.question;

    answersElement.innerHTML = "";
    feedback.textContent = "";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz 🎄"
        : "Next Question →";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-button");

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function checkAnswer(selected, selectedButton) {

    const correctAnswer = questions[currentQuestion].correct;

    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selected === correctAnswer) {

        feedback.textContent = "🎄 Correct! Well done!";

    } else {

        feedback.textContent = "Not quite! Better luck next time!";

        selectedButton.classList.add("incorrect");
    }

    nextButton.disabled = false;
}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        quiz.classList.add("hidden");
        document.querySelector(".welcome").classList.add("hidden");

        finalMessage.classList.remove("hidden");
    }
}

function restartGame() {

    currentQuestion = 0;

    finalMessage.classList.add("hidden");
    quiz.classList.remove("hidden");
    document.querySelector(".welcome").classList.remove("hidden");

    showQuestion();
}

nextButton.addEventListener("click", nextQuestion);

document.getElementById("restart-button")
    .addEventListener("click", restartGame);

showQuestion();
