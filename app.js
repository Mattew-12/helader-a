const flavors = [
  { id: 1, name: "Strawberry", price: 3.5 },
  { id: 2, name: "Chocolate",  price: 3.5 },
  { id: 3, name: "Vanilla",    price: 3.0 },
  { id: 4, name: "Mango",      price: 4.0 },
  { id: 5, name: "Lemon",      price: 3.0 },
  { id: 6, name: "Coconut",    price: 4.0 }
];

let cart = [];

const flavorsEl = document.getElementById("flavors");
const cartListEl = document.getElementById("cart-list");
const totalEl = document.getElementById("total");
const clearBtn = document.getElementById("clear-btn");

function renderFlavors() {
  flavorsEl.innerHTML = "";
  flavors.forEach(function (flavor) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      "<h3>" + flavor.name + "</h3>" +
      "<p class='price'>$" + flavor.price.toFixed(2) + "</p>";
    const btn = document.createElement("button");
    btn.textContent = "Add";
    btn.addEventListener("click", function () {
      addToCart(flavor);
    });
    card.appendChild(btn);
    flavorsEl.appendChild(card);
  });
}

function addToCart(flavor) {
  cart.push(flavor);
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  cartListEl.innerHTML = "";
  cart.forEach(function (item, index) {
    const li = document.createElement("li");
    li.innerHTML =
      "<span>" + item.name + "</span>" +
      "<span>$" + item.price.toFixed(2) + "</span>";
    li.addEventListener("click", function () {
      removeFromCart(index);
    });
    cartListEl.appendChild(li);
  });

  const total = cart.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);
  totalEl.textContent = total.toFixed(2);
}

clearBtn.addEventListener("click", function () {
  cart = [];
  renderCart();
});

renderFlavors();
renderCart();