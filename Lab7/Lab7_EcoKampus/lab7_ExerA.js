// 1. AUTOMATIC SLIDESHOW
let slideIndex = 0;

function showSlides() {

    // Get all slideshow elements
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Return to the first slide when finished
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Repeat slideshow every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start the slideshow
showSlides();

// 2. VOLUNTEER REGISTRATION PROGRESS BAR
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Update progress bar display
function updateProgress() {

    progressBar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    // Check whether registration is full
    if (progress === 100) {

        message.textContent = "Registration full!";
        joinButton.disabled = true;

    } else {

        message.textContent = "";
        joinButton.disabled = false;

    }
}

// Join button event
joinButton.addEventListener("click", function() {

    if (progress < 100) {

        progress += 10;

        updateProgress();

    }

});

// Reset button event
resetButton.addEventListener("click", function() {

    progress = 0;

    updateProgress();

});

// 3. FAQ COLLAPSIBLE SECTION
// Select all collapsible buttons
const collapsibles = document.querySelectorAll(".collapsible");

// Add click event to each FAQ button
collapsibles.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the answer belonging to this button
        const panel = button.nextElementSibling;

        // Open or close the selected answer
        if (panel.style.display === "block") {

            panel.style.display = "none";

        } else {

            panel.style.display = "block";

        }

    });

});
