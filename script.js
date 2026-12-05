
// Update copyright year automatically

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// Navigation buttons

const navButtons = document.querySelectorAll(".nav-button");

navButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        navButtons.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight clicked button

        this.classList.add("active");

    });

});
