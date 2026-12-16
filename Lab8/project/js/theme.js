
// =====================================
// 1. DISPLAY CURRENT YEAR IN FOOTER
// =====================================

const footerYear = document.getElementById("footerYear");

footerYear.textContent = new Date().getFullYear();


// =====================================
// 2. SMOOTH SCROLLING
// =====================================

const navigationLinks = document.querySelectorAll(
    '.navbar a[href^="#"]'
);

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// =====================================
// 3. CLOSE MOBILE MENU AFTER CLICK
// =====================================

const navbarMenu = document.getElementById("navbarMenu");

const navLinks = document.querySelectorAll(
    "#navbarMenu .nav-link"
);

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (window.innerWidth < 992) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu,
                { toggle: false }
            );

            menu.hide();
        }

    });

});


// =====================================
// 4. BOOKING FORM VALIDATION
// =====================================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();
    event.stopPropagation();

    // Add Bootstrap validation class.
    bookingForm.classList.add("was-validated");

    // Check whether all required fields are valid.
    if (bookingForm.checkValidity()) {

        // Show success alert.
        const successAlert = document.getElementById("successAlert");

        successAlert.classList.remove("d-none");

        // Reset form fields.
        bookingForm.reset();

        // Remove validation styling after successful submission.
        bookingForm.classList.remove("was-validated");

    } else {

        // Hide success alert if form is invalid.
        document.getElementById("successAlert")
            .classList.add("d-none");

    }

});
