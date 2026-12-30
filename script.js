
/* =================================
   CURRENT YEAR
================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =================================
   COMING SOON PROJECTS
================================= */

const projectButtons = document.querySelectorAll(
    "[data-coming-soon]"
);

const message = document.getElementById("project-message");

projectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectName = button.dataset.comingSoon;

        if (message) {

            message.textContent =
                projectName + " is coming soon! Stay tuned.";

        }

    });

});
