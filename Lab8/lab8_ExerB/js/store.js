// =========================================
// 1. SHOPPING CART DATA
// =========================================

let cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const toastElement = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");

const cartToast = new bootstrap.Toast(toastElement);


// =========================================
// 2. ADD TO CART
// =========================================

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        cart.push({
            name: productName,
            price: productPrice
        });

        updateCart();

        toastMessage.textContent = productName + " added to your cart!";

        cartToast.show();

    });

});


// =========================================
// 3. UPDATE CART
// =========================================

function updateCart() {

    // Update cart counter.
    cartCount.textContent = cart.length;

    // Clear existing cart items.
    cartItems.replaceChildren();

    // Display empty cart message.
    if (cart.length === 0) {

        const emptyItem = document.createElement("li");

        emptyItem.className = "list-group-item text-muted";
        emptyItem.textContent = "Your cart is empty.";

        cartItems.appendChild(emptyItem);

    } else {

        // Display selected products.
        cart.forEach(function(product) {

            const listItem = document.createElement("li");
            const productName = document.createElement("span");
            const productPrice = document.createElement("strong");

            listItem.className =
                "list-group-item d-flex justify-content-between";

            productName.textContent = product.name;
            productPrice.textContent =
                "RM " + product.price.toFixed(2);

            listItem.appendChild(productName);
            listItem.appendChild(productPrice);

            cartItems.appendChild(listItem);

        });

    }

    // Calculate total price.
    let total = 0;

    cart.forEach(function(product) {
        total += product.price;
    });

    cartTotal.textContent = total.toFixed(2);

}

// =========================================
// 4. CHECKOUT BUTTON
// =========================================

const checkoutBtn = document.getElementById("checkoutBtn");

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add a product first.");

    } else {

        alert("Thank you for shopping with TechZone!");

        // Clear cart after checkout.
        cart = [];

        updateCart();

        // Close cart modal.
        const cartModalElement =
            document.getElementById("cartModal");

        const cartModal =
            bootstrap.Modal.getOrCreateInstance(cartModalElement);

        cartModal.hide();

    }

});


// =========================================
// 5. CONTACT FORM
// =========================================

const contactForm = document.getElementById("contactForm");

const contactSuccess =
    document.getElementById("contactSuccess");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (contactForm.checkValidity()) {

        contactSuccess.classList.remove("d-none");

        contactForm.reset();

    } else {

        contactForm.reportValidity();

        contactSuccess.classList.add("d-none");

    }

});

