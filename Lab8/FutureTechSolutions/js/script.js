
// CONTACT FORM
const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get user input
    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const subject = document.getElementById("subject").value;

    const message = document.getElementById("message").value;

    // Display success message
    formMessage.textContent =
        "Thank you, " + name +
        "! Your inquiry has been submitted successfully.";

    formMessage.style.color = "green";

    // Clear the form
    contactForm.reset();

});

