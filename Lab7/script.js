
// LOGIN FORM DEMONSTRATION
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const formMessage = document.getElementById("formMessage");

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formMessage.textContent =
            "Demo only: your form has been submitted.";
    });


    // AUTOMATIC SLIDESHOW
    let slideIndex = 0;

    const slides = document.getElementsByClassName("slide");

    function showSlides() {

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;

        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";

        setTimeout(showSlides, 3000);
    }

    if (slides.length > 0) {
        showSlides();
    }


    // PROGRESS BAR
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    const increaseButton =
        document.getElementById("increaseProgress");

    const resetButton =
        document.getElementById("resetProgress");

    const progressMessage =
        document.getElementById("progressMessage");

    let progress = 0;

    increaseButton.addEventListener("click", function () {

        if (progress < 100) {

            progress += 10;

            progressBar.style.width = progress + "%";

            progressText.textContent = progress + "%";

            if (progress === 100) {

                progressMessage.textContent =
                    "Congratulations! Progress is complete.";

            } else {

                progressMessage.textContent =
                    "Keep going! You are making progress.";
            }

        } else {

            progressMessage.textContent =
                "Progress is already complete!";
        }
    });


    // RESET PROGRESS BAR
    resetButton.addEventListener("click", function () {

        progress = 0;

        progressBar.style.width = "0%";

        progressText.textContent = "0%";

        progressMessage.textContent = "Let's get started!";
    });


    // COLLAPSIBLE SECTIONS
    const collapsibleButtons =
        document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const content = button.nextElementSibling;

            const isOpen = content.style.display === "block";

            content.style.display = isOpen ? "none" : "block";

            button.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            button.querySelector("span").textContent =
                isOpen ? "+" : "−";
        });
    });

});
