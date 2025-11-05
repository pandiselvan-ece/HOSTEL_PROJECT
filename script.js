const vendingSlots = [];
const rows = ["A","B","C","D","E","F","G"];
const cols = [1,2,3,4,5,6];

// load saved items or default
let items = JSON.parse(localStorage.getItem("vendingItems")) || {};

rows.forEach(r => {
  cols.forEach(c => {
    const slot = r + c;
    if (!items[slot]) {
      items[slot] = { name: "Empty Slot", price: "", img: "https://via.placeholder.com/100" };
    }
    vendingSlots.push(slot);
  });
});

const grid = document.getElementById("vending-grid") || document.getElementById("admin-grid");

// ---- CUSTOMER VIEW ----
if (grid && grid.id === "vending-grid") {
  vendingSlots.forEach(slot => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${slot}</h4>
      <img src="${items[slot].img}" alt="${items[slot].name}">
      <p>${items[slot].name}</p>
      <p>₹${items[slot].price || "-"}</p>
      <button onclick="openOrder('${slot}')">Buy</button>
    `;
    grid.appendChild(card);
  });
}

// ---- ADMIN VIEW ----
if (grid && grid.id === "admin-grid") {
  vendingSlots.forEach(slot => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h4>${slot}</h4>
      <input type="text" id="name-${slot}" value="${items[slot].name}" placeholder="Item name">
      <input type="number" id="price-${slot}" value="${items[slot].price}" placeholder="Price">
      <input type="text" id="img-${slot}" value="${items[slot].img}" placeholder="Image URL">
    `;
    grid.appendChild(card);
  });

  document.getElementById("save-items").addEventListener("click", () => {
    vendingSlots.forEach(slot => {
      items[slot] = {
        name: document.getElementById(`name-${slot}`).value,
        price: document.getElementById(`price-${slot}`).value,
        img: document.getElementById(`img-${slot}`).value,
      };
    });
    localStorage.setItem("vendingItems", JSON.stringify(items));
    alert("Items saved!");
  });
}

// ---- ORDER POPUP ----
const popup = document.getElementById("order-popup");
function openOrder(slot) {
  document.getElementById("selected-item").textContent = `Selected: ${items[slot].name} (${slot})`;
  popup.classList.remove("hidden");
}

if (popup) {
  document.getElementById("close-popup").addEventListener("click", () => popup.classList.add("hidden"));
  document.getElementById("confirm-order").addEventListener("click", () => {
    alert("Order placed! (Demo only)");
    popup.classList.add("hidden");
  });
}
