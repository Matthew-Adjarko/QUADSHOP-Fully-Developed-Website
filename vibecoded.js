const collections = {
    women: [
        { id: 1, image: "images/g1.jpg", title: "Dinner Wear 1", price: 19.99 },
        { id: 2, image: "images/g2.jpg", title: "Dinner Wear 2", price: 29.99 },
        { id: 3, image: "images/g3.jpg", title: "Dinner Wear 3", price: 15.50 },
        { id: 4, image: "images/g4.jpg", title: "Dinner Wear 4", price: 25.00 },
        { id: 5, image: "images/g5.jpg", title: "Dinner Wear 5", price: 18.75 },
        { id: 6, image: "images/g6.jpg", title: "Dinner Wear 6", price: 40.00 },
        { id: 7, image: "images/g7.jpg", title: "Dinner Wear 7", price: 22.10 },
        { id: 8, image: "images/g8.jpg", title: "Dinner Wear 8", price: 35.99 }
    ],

    men: [
        { id: 9, image: "images/b1.jpg", title: "Men Item 1", price: 21.99 },
        { id: 10, image: "images/b2.jpg", title: "Men Item 2", price: 28.50 },
        { id: 11, image: "images/b3.jpg", title: "Men Item 3", price: 16.00 },
        { id: 12, image: "images/b4.jpg", title: "Men Item 4", price: 33.00 },
        { id: 13, image: "images/b5.jpg", title: "Men Item 5", price: 19.99 },
        { id: 14, image: "images/b6.jpg", title: "Men Item 6", price: 45.00 },
        { id: 15, image: "images/b7.jpg", title: "Men Item 7", price: 27.30 },
        { id: 16, image: "images/b8.jpg", title: "Men Item 8", price: 38.99 }
    ],

    kids: [
        { id: 17, image: "images/k1.jpg", title: "Kid Item 1", price: 10.00 },
        { id: 18, image: "images/k2.jpg", title: "Kid Item 2", price: 12.50 },
        { id: 19, image: "images/k3.jpg", title: "Kid Item 3", price: 9.99 },
        { id: 20, image: "images/k4.jpg", title: "Kid Item 4", price: 14.00 },
        { id: 21, image: "images/k5.jpg", title: "Kid Item 5", price: 11.75 },
        { id: 22, image: "images/k6.jpg", title: "Kid Item 6", price: 16.00 },
        { id: 23, image: "images/k7.jpg", title: "Kid Item 7", price: 13.30 },
        { id: 24, image: "images/k8.jpg", title: "Kid Item 8", price: 18.99 }
    ]
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ================= INIT ================= */
document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    updateCartUI();
});

/* ================= RENDER PRODUCTS ================= */
function renderAll() {
    renderGrid("women-grid", collections.women);
    renderGrid("men-grid", collections.men);
    renderGrid("kids-grid", collections.kids);
}

function renderGrid(id, items) {
    const grid = document.getElementById(id);
    grid.innerHTML = "";

    items.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" class="product-img">
                <h3>${product.title}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

/* ================= CART ================= */
function addToCart(id) {

    let product = findProduct(id);

    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function findProduct(id) {
    return [...collections.women, ...collections.men, ...collections.kids]
        .find(p => p.id === id);
}

/* ================= CART UI ================= */
function updateCartUI() {

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let totalCount = 0;
    let totalPrice = 0;

    cart.forEach(item => {

        totalCount += item.quantity;
        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" class="cart-img">
                <div>
                    <h4>${item.title}</h4>
                    <p>$${item.price} x ${item.quantity}</p>
                    <button onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    cartCount.textContent = totalCount;

    cartItems.innerHTML += `
        <div style="margin-top:10px;">
            <h3>Total: $${totalPrice.toFixed(2)}</h3>
            <button class="checkout-btn" onclick="openCheckout()">Checkout</button>
        </div>
    `;
}

/* ================= CART TOGGLE ================= */
function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("active");
}

/* ================= CHECKOUT ================= */
function openCheckout() {

    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    document.getElementById("checkoutModal").style.display = "flex";

    renderCheckout();
}

function closeCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}

function renderCheckout() {

    const body = document.getElementById("checkoutBody");
    const total = document.getElementById("checkoutTotal");

    body.innerHTML = "";

    let grandTotal = 0;

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;
        grandTotal += subtotal;

        body.innerHTML += `
            <tr>
                <td>${item.title}</td>
                <td>${item.quantity}</td>
                <td>$${item.price}</td>
                <td>$${subtotal.toFixed(2)}</td>
            </tr>
        `;
    });

    total.innerHTML = `Grand Total: $${grandTotal.toFixed(2)}`;
}

// Clear Cart
function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
}

/* ================= RECEIPT DOWNLOAD ================= */
function downloadReceipt() {

    const receiptTemplate = document.querySelector(".receipt");

    // Clone receipt safely
    const receiptClone = receiptTemplate.cloneNode(true);

    const body = receiptClone.querySelector("#receipt-body");
    const totalEl = receiptClone.querySelector("#receipt-total");
    const numberEl = receiptClone.querySelector("#receipt-number");
    const dateEl = receiptClone.querySelector("#receipt-date");

    body.innerHTML = "";

    let grandTotal = 0;

    // Build rows FIRST (no DOM mutation inside loop)
    const rows = cart.map(item => {
        const subtotal = item.price * item.quantity;
        grandTotal += subtotal;

        return `
            <tr>
                <td>${item.title}</td>
                <td>${item.quantity}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>$${subtotal.toFixed(2)}</td>
            </tr>
        `;
    }).join("");

    body.innerHTML = rows;

    numberEl.textContent = "Receipt No: QS-" + Date.now();
    dateEl.textContent = "Date: " + new Date().toLocaleString();
    totalEl.textContent = "Total: $" + grandTotal.toFixed(2);

    // Put in visible offscreen container
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "0";
    container.style.background = "#fff";
    container.appendChild(receiptClone);

    document.body.appendChild(container);

    // Wait for render BEFORE PDF
    setTimeout(() => {

        html2pdf()
            .set({
                margin: 0.4,
                filename: "QuadShop_Receipt.pdf",
                image: { type: "jpeg", quality: 1 },
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    scrollY: 0
                },
                jsPDF: {
                    unit: "mm",
                    format: "a4",
                    orientation: "portrait"
                }
            })
            .from(receiptClone)
            .save()
            .then(() => {
                document.body.removeChild(container);
            });

    }, 300);
}
/* ================= SAVE CART ================= */
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}