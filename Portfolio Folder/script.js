
document.addEventListener("DOMContentLoaded", function () {

    // Automatically update the copyright year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Project links
    const projectLinks = document.querySelectorAll(".project-bubble");

    projectLinks.forEach(function (bubble) {

        bubble.addEventListener("click", function (event) {

            const projectName = bubble.dataset.project;
            const projectLink = bubble.getAttribute("href");

            // Show a message for projects that are not ready
            if (
                !projectLink ||
                projectLink === "#" ||
                bubble.classList.contains("coming-soon")
            ) {
                event.preventDefault();

                const name = projectName || "This project";

                alert(name + " is coming soon! Stay tuned.");
            }

        });

    });

    // Small animation when a project bubble is clicked
    projectLinks.forEach(function (bubble) {

        bubble.addEventListener("click", function () {

            bubble.classList.add("bubble-clicked");

            setTimeout(function () {
                bubble.classList.remove("bubble-clicked");
            }, 250);

        });

    });

});
