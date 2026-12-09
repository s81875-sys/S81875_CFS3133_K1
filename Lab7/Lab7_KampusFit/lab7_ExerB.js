
// ======================================
// 1. GET FORM ELEMENTS
// ======================================

const form = document.getElementById("membershipForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const activityInput = document.getElementById("activity");

// Progress bar elements
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");


// ======================================
// 2. PROGRESS BAR FUNCTION
// ======================================

function updateProgress() {

    // Store all four form fields
    const fields = [
        nameInput,
        emailInput,
        phoneInput,
        activityInput
    ];

    // Count completed fields
    let completedFields = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Calculate percentage
    let progress = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% Completed";

    // Display message when all fields are completed
    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


// ======================================
// 3. ADD EVENT LISTENERS TO FORM FIELDS
// ======================================

// Update progress when user types
nameInput.addEventListener("input", updateProgress);

emailInput.addEventListener("input", updateProgress);

phoneInput.addEventListener("input", updateProgress);

// Update progress when user selects an activity
activityInput.addEventListener("change", updateProgress);


// ======================================
// 4. FORM SUBMISSION
// ======================================

form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check whether all fields are completed
    if (form.checkValidity()) {

        document.getElementById("formMessage").textContent =
            "Thank you! Your registration is successful.";

        // Clear form after submission
        form.reset();

        // Reset progress bar
        updateProgress();

    }

});


