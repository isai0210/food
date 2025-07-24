const menu = [
  { id: 1, name: "Pizza", price: 10, image: "https://source.unsplash.com/400x300/?pizza" },
  { id: 2, name: "Burger", price: 7.5, image: "https://source.unsplash.com/400x300/?burger" },
  { id: 3, name: "Pasta", price: 8.25, image: "https://source.unsplash.com/400x300/?pasta" },
  { id: 4, name: "Fries", price: 4.0, image: "https://source.unsplash.com/400x300/?fries" }
];

let cart = [];

function renderMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = '';
  menu.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <h3>${item.name}</h3>
      <p>$${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    menuDiv.appendChild(div);
  });
}

function addToCart(id) {
  const item = menu.find(i => i.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart");
  cartList.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - $${item.price}`;
    cartList.appendChild(li);
  });
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const orderItems = cart.map(item => ({
    itemName: item.name,
    price: item.price
  }));

  fetch("/api/order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(orderItems)
  })
  .then(res => res.text())
  .then(msg => {
    alert("Order placed successfully!");
    cart = [];
    updateCart();
  })
  .catch(err => {
    console.error("Error placing order:", err);
    alert("Failed to place order.");
  });
}

renderMenu();
