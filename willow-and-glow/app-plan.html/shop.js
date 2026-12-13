// Shopping cart

const cart = JSON.parse(localStorage.getItem("cart")) || [];

const addToCartButtons = document.querySelectorAll(".add-to-cart");
const cartButton = document.querySelector("#cart-button");
const cartQuantity = document.querySelector("#cart-quantity");
const cartModal = document.querySelector("#cart-modal");
const closeCart = document.querySelector("#close-cart");
const cartItemsList = document.querySelector("#cart-items");
const cartModalQuantity = document.querySelector("#cart-modal-quantity");
const cartTotal = document.querySelector("#cart-total");
const clearCartButton = document.querySelector("#clear-cart");

// Add products to cart
addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        cart.push({
            name: name,
            price: price
        });

        updateCart();
    });
});

// Update cart information
function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));

    const quantity = cart.length;

    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    }, 0);

    cartQuantity.textContent = quantity;
    cartModalQuantity.textContent = quantity;
    cartTotal.textContent = total.toFixed(2);

    cartItemsList.innerHTML = "";

    cart.forEach((item, index) => {
    const listItem = document.createElement("li");

    listItem.textContent = `${item.name} - $${item.price.toFixed(2)}`;

    const removeButton = document.createElement("button");

    removeButton.textContent = "REMOVE";

    removeButton.addEventListener("click", () => {
        cart.splice(index, 1);
        updateCart();
    });

    listItem.classList.add("cart-item");

    removeButton.classList.add("remove-button");

    listItem.appendChild(removeButton);

    cartItemsList.appendChild(listItem);
    });
}

// Open shopping cart
if (cartButton) {
    cartButton.addEventListener("click", () => {
        cartModal.showModal();
    });
}
// Close shopping cart
if (closeCart) {
    closeCart.addEventListener("click", () => {
        cartModal.close();
    });
}
// Clear shopping cart
if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
        cart.length = 0;
        updateCart();
    });
}

updateCart();
