
// Global Variables
var canteenName = "Campus Canteen";
let cartItems = 0;
const gstRate = 5;

let cart = [];

const foods = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

// MODULE 1: VARIABLES AND SCOPE

function exploreScope() {
    var oldVariable = "var example";
    let newVariable = "let example";
    const fixedVariable = "const example";

    let functionMessage = "";

    function showFunctionScope() {
        let billAmount = 300;
        functionMessage = "Function scope: " + billAmount;
    }

    let blockMessage = "";

    if (true) {
        let discount = 50;
        const gst = 5;
        blockMessage = "Block scope: Discount = " + discount +
            ", GST = " + gst;
    }

    function showLexicalScope() {
        let total = 500;

        function displayTotal() {
            return "Lexical scope: Total = ₹" + total;
        }

        return displayTotal();
    }

    showFunctionScope();

    document.getElementById("scopeResult").innerHTML =
        oldVariable + "<br>" +
        newVariable + "<br>" +
        fixedVariable + "<br>" +
        "Global scope: " + canteenName + "<br>" +
        functionMessage + "<br>" +
        blockMessage + "<br>" +
        showLexicalScope();

    console.log("Variables and Scope demonstrated");
}

document.getElementById("scopeBtn").addEventListener("click", exploreScope);


// MODULE 2: FUNCTIONS

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn").addEventListener("click", function () {
    let result = calculateTotal(100, 2);
    document.getElementById("functionResult").innerHTML =
        "Function Declaration: ₹" + result;
});

// Function Expression
const calculateGST = function (amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn").addEventListener("click", function () {
    document.getElementById("functionResult").innerHTML =
        "Function Expression GST: ₹" + calculateGST(500);
});

// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn").addEventListener("click", function () {
    document.getElementById("functionResult").innerHTML =
        "Arrow Function Discount: ₹" + calculateDiscount(500);
});

// Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function () {
    document.getElementById("functionResult").innerHTML =
        "Anonymous Function executed successfully";
});

// IIFE
document.getElementById("iifeBtn").addEventListener("click", function () {
    (function () {
        document.getElementById("functionResult").innerHTML =
            "IIFE: Application initialized immediately!";
    })();
});

// Function without parameters
function welcomeMessage() {
    document.getElementById("welcomeResult").innerHTML =
        "Welcome to " + canteenName + "!";
}


// MODULE 3: EVENTS

const mouseBox = document.getElementById("mouseBox");

mouseBox.addEventListener("click", function () {
    mouseBox.innerHTML = "Mouse click event occurred!";
});

mouseBox.addEventListener("dblclick", function () {
    mouseBox.innerHTML = "Double click event occurred!";
});

mouseBox.addEventListener("mouseover", function () {
    mouseBox.style.background = "#ffd166";
});

mouseBox.addEventListener("mouseout", function () {
    mouseBox.style.background = "#e8eef8";
});

mouseBox.addEventListener("mousedown", function () {
    mouseBox.style.color = "red";
});

mouseBox.addEventListener("mouseup", function () {
    mouseBox.style.color = "#333";
});

mouseBox.addEventListener("mousemove", function (event) {
    console.log("Mouse position:", event.clientX, event.clientY);
});

document.getElementById("mouseTest").addEventListener("click", function () {
    document.getElementById("triggerResult").innerHTML =
        "Mouse events: click, dblclick, mouseover, mouseout, mousedown, mouseup and mousemove.";
});

// Keyboard Events
document.getElementById("keyInput").addEventListener("keydown", function (event) {
    document.getElementById("keyResult").innerHTML =
        "Key pressed: " + event.key;
});

document.getElementById("keyInput").addEventListener("keyup", function (event) {
    console.log("Key released:", event.key);
});

// Search input and keyup
document.getElementById("eventSearch").addEventListener("input", function () {
    document.getElementById("searchResult").innerHTML =
        "Searching for: " + this.value;
});

document.getElementById("eventSearch").addEventListener("keyup", function () {
    console.log("Search key released");
});

// Form Events
const demoName = document.getElementById("demoName");

demoName.addEventListener("focus", function () {
    demoName.style.border = "2px solid blue";
});

demoName.addEventListener("blur", function () {
    demoName.style.border = "1px solid #ccc";
});

document.getElementById("demoForm").addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("formResult").innerHTML =
        "Hello " + demoName.value + ", form submitted!";
});

document.getElementById("formTest").addEventListener("click", function () {
    document.getElementById("formResult").innerHTML =
        "Form events: submit, input, change, focus and blur.";
});

// Change event example
document.getElementById("demoName").addEventListener("change", function () {
    console.log("Name changed:", this.value);
});


// MODULE 4: EVENT TRIGGERS

function inlineMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Inline event handling executed!";
}

// DOM Event Property
document.getElementById("domBtn").onclick = function () {
    document.getElementById("triggerResult").innerHTML =
        "DOM Event Property executed!";
};

// addEventListener()
function showListenerMessage() {
    document.getElementById("triggerResult").innerHTML =
        "addEventListener executed!";
}

const listenerButton = document.getElementById("listenerBtn");

listenerButton.addEventListener("click", showListenerMessage);

// removeEventListener()
document.getElementById("removeBtn").addEventListener("click", function () {
    listenerButton.removeEventListener("click", showListenerMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event Listener removed. Click the listener button to test.";
});

// click() and Add to Cart
document.getElementById("realAddBtn").addEventListener("click", function () {
    addToCart(1);
});

document.getElementById("autoAddBtn").addEventListener("click", function () {
    document.getElementById("realAddBtn").click();
});

// dispatchEvent()
document.getElementById("cart").addEventListener("itemAdded", function () {
    document.getElementById("triggerResult").innerHTML =
        "Cart updated using dispatchEvent()!";
});

document.getElementById("dispatchBtn").addEventListener("click", function () {
    const event = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(event);
});

// Custom Event
document.addEventListener("orderPlaced", function (event) {
    document.getElementById("triggerResult").innerHTML =
        "Custom Event: Order " + event.detail.orderId +
        " - " + event.detail.status;
});

document.getElementById("customBtn").addEventListener("click", function () {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);
});


// MODULE 5: POPUP BOXES

document.getElementById("alertBtn").addEventListener("click", function () {
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function () {
    let result = confirm("Do you want to place an order?");

    document.getElementById("popupResult").innerHTML =
        result ? "Order Confirmed" : "Order Cancelled";
});

document.getElementById("promptBtn").addEventListener("click", function () {
    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("popupResult").innerHTML =
            "Welcome, " + customerName + "!";
    } else {
        document.getElementById("popupResult").innerHTML =
            "No name entered.";
    }
});


// FOOD MENU AND SHOPPING CART

function displayFoods(items = foods) {
    const foodMenu = document.getElementById("foodMenu");

    foodMenu.innerHTML = "";

    if (items.length === 0) {
        foodMenu.innerHTML = "<p>No food items found.</p>";
        return;
    }

    items.forEach(function (food) {
        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
            <button class="add-food-btn">Add to Cart</button>
        `;

        card.querySelector("button").addEventListener("click", function () {
            addToCart(food.id);
        });

        foodMenu.appendChild(card);
    });
}

// Search food items
document.getElementById("foodSearch").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredFoods = foods.filter(function (food) {
        return food.name.toLowerCase().includes(searchText);
    });

    displayFoods(filteredFoods);
});

// Function with parameters and return value
function addToCart(foodId) {
    const food = foods.find(function (item) {
        return item.id === foodId;
    });

    if (!food) return;

    const existingItem = cart.find(function (item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    displayCart();

    // Notify cart update
    document.getElementById("cart").dispatchEvent(
        new Event("itemAdded")
    );
}

// Display Cart
function displayCart() {
    const cartDiv = document.getElementById("cart");

    cartItems = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartDiv.innerHTML = "";

        cart.forEach(function (item) {
            const subtotal = calculateTotal(item.price, item.quantity);

            const div = document.createElement("div");
            div.className = "cart-item";

            div.innerHTML = `
                <div>
                    <b>${item.name}</b><br>
                    Price: ₹${item.price}<br>
                    Quantity: ${item.quantity}<br>
                    Subtotal: ₹${subtotal}
                </div>

                <div>
                    <button class="decrease">-</button>
                    <button class="increase">+</button>
                    <button class="remove">Remove</button>
                </div>
            `;

            div.querySelector(".decrease").addEventListener("click", function () {
                changeQuantity(item.id, -1);
            });

            div.querySelector(".increase").addEventListener("click", function () {
                changeQuantity(item.id, 1);
            });

            div.querySelector(".remove").addEventListener("click", function () {
                removeItem(item.id);
            });

            cartDiv.appendChild(div);
        });
    }

    calculateBill();
}

// Change quantity
function changeQuantity(foodId, amount) {
    const item = cart.find(function (food) {
        return food.id === foodId;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(foodId);
    } else {
        displayCart();
    }
}

// Remove item
function removeItem(foodId) {
    cart = cart.filter(function (item) {
        return item.id !== foodId;
    });

    displayCart();
}

// Calculate final bill
function calculateBill() {
    let subtotal = 0;

    cart.forEach(function (item) {
        subtotal += calculateTotal(item.price, item.quantity);
    });

    const gst = calculateGST(subtotal);
    const discount = calculateDiscount(subtotal);
    const finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("gst").innerText = gst.toFixed(2);
    document.getElementById("discount").innerText = discount.toFixed(2);
    document.getElementById("finalTotal").innerText = finalTotal.toFixed(2);
}

// Place Order
document.getElementById("orderBtn").addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Please add items to your cart!");
        return;
    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    const confirmed = confirm("Do you want to confirm your order?");

    if (confirmed) {
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: Date.now(),
                status: "Success",
                customer: customerName
            }
        });

        document.dispatchEvent(orderEvent);

        document.getElementById("customerResult").innerHTML =
            "Customer Name: " + customerName;

        document.getElementById("orderStatus").innerHTML =
            "Your order has been placed successfully!";

        alert("Thank you " + customerName + "! Your order is successful.");

        cart = [];
        displayCart();
    } else {
        document.getElementById("orderStatus").innerHTML =
            "Order cancelled.";
    }
});


// Window and Document Events

document.addEventListener("DOMContentLoaded", function () {
    console.log("Campus Canteen page loaded");
    displayFoods();
    displayCart();
});

window.addEventListener("load", function () {
    console.log("All page resources loaded");
});

window.addEventListener("resize", function () {
    console.log("Window resized");
});

window.addEventListener("scroll", function () {
    console.log("Page scrolling");
});


// IIFE - Initialize application
(function () {
    console.log("Campus Canteen Application Initialized");
})();
