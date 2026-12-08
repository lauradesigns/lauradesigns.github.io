
// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// COMING SOON PROJECTS

const projectButtons = document.querySelectorAll(
    "[data-coming-soon]"
);

const message = document.getElementById("project-message");

projectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectName = button.dataset.comingSoon;

        message.textContent =
            projectName + " is coming soon! Stay tuned.";

    });

});
