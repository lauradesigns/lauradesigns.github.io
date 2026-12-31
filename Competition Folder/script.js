
const challenges = [

    {
        month: "1",
        title: "Adidas x SheCodes: Rebuild the Adidas Homepage",
        description: "Create and develop an Adidas-inspired website using HTML, CSS and JavaScript.",
        detail: "Focus on design, product layouts, navigation and interactive features.",
        status: "In Progress",
        link: ""
    },

    {
        month: "2",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "3",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "4",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "5",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "6",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "7",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "8",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "9",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "10",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "11",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    },

    {
        month: "12",
        title: "Coming Soon",
        description: "A new challenge is waiting to be discovered.",
        detail: "Keep learning, practising and developing your skills.",
        status: "Coming Soon",
        link: ""
    }

];


/* ELEMENTS */

const monthList = document.getElementById("monthList");

const progressBar = document.getElementById("progressBar");
const progressPercentage = document.getElementById("progressPercentage");

const challengeCounter = document.getElementById("challengeCounter");
const challengeStatus = document.getElementById("challengeStatus");

const challengeTitle = document.getElementById("challengeTitle");
const challengeDescription = document.getElementById("challengeDescription");
const challengeDetail = document.getElementById("challengeDetail");

const projectButton = document.getElementById("projectButton");


/* CREATE MONTH BUTTONS */

function createMonthList() {

    monthList.innerHTML = "";

    challenges.forEach((challenge, index) => {

        const button = document.createElement("button");

        button.className = "month-button";
        button.type = "button";

        button.innerHTML = `
            <span class="month-number">${challenge.month}</span>
            <span class="month-check"></span>
        `;

        button.addEventListener("click", () => {
            showChallenge(index);
        });

        monthList.appendChild(button);

    });

}


/* UPDATE PROGRESS */

function updateProgress() {

    const completed = challenges.filter(
        challenge => challenge.status === "Completed"
    ).length;

    const percentage = Math.round(
        (completed / challenges.length) * 100
    );

    progressBar.style.width = `${percentage}%`;

    progressPercentage.textContent = `${percentage}%`;

}


/* DISPLAY CHALLENGE */

function showChallenge(index) {

    if (index < 0 || index >= challenges.length) {
        return;
    }

    const challenge = challenges[index];


    /* CHALLENGE INFORMATION */

    challengeCounter.textContent =
        `CHALLENGE ${String(index + 1).padStart(2, "0")} / 12`;


    /* HIGHLIGHT SHECODES */

    if (index === 0) {

        challengeTitle.innerHTML =
            'Adidas x <span class="shecodes-text">SheCodes</span>: Rebuild the Adidas Homepage';

    } else {

        challengeTitle.textContent = challenge.title;

    }


    challengeDescription.textContent = challenge.description;

    challengeDetail.textContent = challenge.detail;


    /* STATUS */

    challengeStatus.textContent = challenge.status;

    challengeStatus.className = "status-badge";

    if (challenge.status === "Completed") {

        challengeStatus.classList.add("completed");

    } else if (challenge.status === "Coming Soon") {

        challengeStatus.classList.add("coming-soon");

    }


    /* PROJECT BUTTON */

    projectButton.classList.remove("disabled");

    if (challenge.link && challenge.link.trim() !== "") {

        projectButton.href = challenge.link;
        projectButton.textContent = "View Project";

    } else {

        projectButton.href = "#";
        projectButton.classList.add("disabled");

        if (challenge.status === "Coming Soon") {

            projectButton.textContent = "Coming Soon";

        } else if (challenge.status === "Completed") {

            projectButton.textContent = "Completed";

        } else {

            projectButton.textContent = "In Progress";

        }

    }


    /* MONTH BUTTONS AND COMPLETED TICKS */

    const monthButtons = document.querySelectorAll(".month-button");

    monthButtons.forEach((button, buttonIndex) => {

        button.classList.toggle(
            "active",
            buttonIndex === index
        );

        const check = button.querySelector(".month-check");

        if (challenges[buttonIndex].status === "Completed") {

            check.textContent = "✓";

        } else {

            check.textContent = "";

        }

    });


    /* UPDATE PROGRESS */

    updateProgress();

}


/* START DASHBOARD */

createMonthList();

showChallenge(0);
