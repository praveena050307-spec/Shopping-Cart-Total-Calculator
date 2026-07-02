// Products Array

const products = [
    {
        name: "🍎 Apple",
        price: 50,
        quantity: 2
    },
    {
        name: "🍞 Bread",
        price: 40,
        quantity: 1
    },
    {
        name: "🥛 Milk",
        price: 60,
        quantity: 3
    },
    {
        name: "🥚 Eggs",
        price: 80,
        quantity: 1
    },
    {
        name: "☕ Coffee",
        price: 150,
        quantity: 1
    }
];

// Elements

const productList = document.getElementById("product-list");
const subtotal = document.getElementById("subtotal");
const gst = document.getElementById("gst");
const total = document.getElementById("total");
const clearCart = document.getElementById("clear-cart");


// Display Products

function displayProducts() {

    productList.innerHTML = "";

    if (products.length === 0) {

        productList.innerHTML = `
            <div class="empty-cart">
                <h2>🛍️ Your Cart is Empty</h2>
                <p>Add some products to continue shopping.</p>
            </div>
        `;

        subtotal.textContent = "₹0.00";
        gst.textContent = "₹0.00";
        total.textContent = "₹0.00";

        return;
    }

    products.forEach((product, index) => {

        const card = document.createElement("div");
        card.className = "product";

        card.innerHTML = `

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>Fresh Quality Product</p>

            </div>


            <div class="product-actions">

                <div class="price">
                    ₹${product.price}
                </div>

                <div class="quantity-box">

                    <button class="quantity-btn"
                        onclick="decreaseQuantity(${index})">
                        −
                    </button>

                    <span class="quantity">
                        ${product.quantity}
                    </span>

                    <button class="quantity-btn"
                        onclick="increaseQuantity(${index})">
                        +
                    </button>

                </div>

                <button class="remove-btn"
                    onclick="removeProduct(${index})">

                    🗑 Remove

                </button>

            </div>

        `;

        productList.appendChild(card);

    });

    calculateTotal();

}


// Increase

function increaseQuantity(index) {

    products[index].quantity++;

    displayProducts();

}


// Decrease

function decreaseQuantity(index) {

    if (products[index].quantity > 1) {

        products[index].quantity--;

    }

    displayProducts();

}


// Remove

function removeProduct(index) {

    products.splice(index, 1);

    displayProducts();

}


// Total

function calculateTotal() {

    let sub = 0;

    products.forEach(product => {

        sub += product.price * product.quantity;

    });

    let tax = sub * 0.18;

    let grandTotal = sub + tax;

    subtotal.textContent = "₹" + sub.toFixed(2);

    gst.textContent = "₹" + tax.toFixed(2);

    total.textContent = "₹" + grandTotal.toFixed(2);

}


// Clear Cart

clearCart.addEventListener("click", function () {

    if (products.length === 0) return;

    if (confirm("Do you want to clear the cart?")) {

        products.length = 0;

        displayProducts();

    }

});


// Initial Load

displayProducts();