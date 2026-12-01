
const WHATSAPP_NUMBER = "917972133833";

const menuData = {
  "Hot Beverages": [
    ["Adrak Tea",20],["Lemon Tea",25],["Green Tea",25],
    ["Black Tea",25],["Hot Coffee",30],["Hot Choco Coffee",45]
  ],
  "Fries": [
    ["Peri Peri Fries",90],["Classic Fries",70],["Cheesy Fries",109]
  ],
  "Cold Coffee": [
    ["Classic Cold Coffee",70],["Chocolate Cold Coffee",85]
  ],
  "Mojita": [
    ["Peach Mojita",80],["Blueberry Mojita",80],
    ["Green Apple Mojita",80],["Red Melon Mojita",80],
    ["Masala Mint Mojita",80],["Virgin Mint Mojita",80]
  ],
  "Pizza": [
    ["Cheese Pizza",109],["Margherita Pizza",119],
    ["Cheese Tomato Onion Pizza",139],["Corn Pizza",149],
    ["Tandoori Panner Pizza",170],["Veggie Panner Pizza",180],
    ["Veg Loaded Pizza",199]
  ],
  "Double Decker Pizza": [
    ["Margherita DD",79],["Corn DD",99],
    ["Veg Loaded DD",109],["Tandoori Panner DD",119]
  ],
  "Pasta": [
    ["White Sauce Pasta",100],["Tangy Tomato Pasta",120]
  ],
  "Momos": [
    ["Veg Momos",99],["Panner Momos",109],["Cheese Momos",139]
  ],
  "Maggi": [
    ["Classic Maggi",50],["Veg Maggi",60],["Cheese Maggi",70]
  ],
  "Sandwich": [
    ["Veg Grill Sandwich",89],["Veg Cheese Grill",99],
    ["Corn Cheese Sandwich",109],["Tandoori Panner Sandwich",120],
    ["Jumbo Sandwich",149]
  ],
  "Burger": [
    ["Veg Classic Burger",70],["Veg Cheese Burger",100],
    ["Veg Tandoori Burger",120],["Panner Tandoori Burger",140]
  ],
  "Toast": [
    ["Chilly Cheese Toast",100]
  ],
  "Shakes": [
    ["Strawberry Shake",69],["Mango Shake",69],
    ["Pineapple Shake",69],["Rose Shake",79],
    ["Chocolate Shake",69],["Dark Chocolate Shake",89],
    ["KitKat Shake",89],["Oreo Shake",89],
    ["Brownie Shake",119],["Nutella Shake",129],
    ["Blueberry Shake",79]
  ],
  "Chocolicious": [
    ["Chocolate Shake",70],["Dark Chocolate",90],
    ["Roserio Shake",90],["KitKat Shake",90],
    ["Oreo Shake",90],["Brownie Shake",120],
    ["Nutella Shake",120]
  ]
};

let cart = {};
let activeCategory = Object.keys(menuData)[0];

const menuElement = document.getElementById("menu");
const categoryElement = document.getElementById("categories");
const cartModal = document.getElementById("cart-modal");

function money(amount) {
  return "₹" + amount;
}

function getQuantity(name) {
  return cart[name] ? cart[name].qty : 0;
}

// QR table selection
const params = new URLSearchParams(window.location.search);
const qrTable = params.get("table");
const tableSelect = document.getElementById("table");

if (qrTable && [...tableSelect.options].some(o => o.value === qrTable)) {
  tableSelect.value = qrTable;
}

// Category buttons
function renderCategories() {
  categoryElement.innerHTML = "";

  Object.keys(menuData).forEach(category => {
    const btn = document.createElement("button");
    btn.textContent = category;
    btn.className = category === activeCategory ? "active" : "";

    btn.onclick = () => {
      activeCategory = category;
      renderCategories();
      renderMenu();
    };

    categoryElement.appendChild(btn);
  });
}

// Food menu
function renderMenu() {
  menuElement.innerHTML = "";

  menuData[activeCategory].forEach(item => {
    const name = item[0];
    const price = item[1];
    const qty = getQuantity(name);

    const card = document.createElement("div");
    card.className = "menu-item";

    card.innerHTML = `
      <h3>${name}</h3>
      <p>Freshly prepared with love ❤️</p>
      <div class="item-bottom">
        <span class="price">${money(price)}</span>
        <div class="item-action"></div>
      </div>
    `;

    const action = card.querySelector(".item-action");

    if (qty === 0) {
      action.innerHTML = `<button class="add-btn">ADD +</button>`;

      action.querySelector("button").onclick = () => {
        cart[name] = {price, qty:1};
        renderMenu();
        updateCart();
      };
    } else {
      action.innerHTML = `
        <div class="qty-control">
          <button class="minus">−</button>
          <span>${qty}</span>
          <button class="plus">+</button>
        </div>
      `;

      action.querySelector(".minus").onclick = () => {
        cart[name].qty--;

        if (cart[name].qty <= 0) {
          delete cart[name];
        }

        renderMenu();
        updateCart();
      };

      action.querySelector(".plus").onclick = () => {
        cart[name].qty++;
        renderMenu();
        updateCart();
      };
    }

    menuElement.appendChild(card);
  });
}

// Cart totals
function updateCart() {
  let totalItems = 0;
  let totalPrice = 0;

  Object.values(cart).forEach(item => {
    totalItems += item.qty;
    totalPrice += item.price * item.qty;
  });

  document.getElementById("cart-count").textContent =
    totalItems + (totalItems === 1 ? " item" : " items");

  document.getElementById("cart-total").textContent = money(totalPrice);
  document.getElementById("modal-total").textContent = money(totalPrice);

  renderCartItems();
}

// Cart popup content
function renderCartItems() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  Object.entries(cart).forEach(([name, item]) => {
    const row = document.createElement("div");
    row.className = "cart-row";

    row.innerHTML = `
      <div>
        <h4>${name}</h4>
        <p>${money(item.price)} × ${item.qty}</p>
      </div>
      <strong>${money(item.price * item.qty)}</strong>
    `;

    cartItems.appendChild(row);
  });
}

// Open cart
document.getElementById("view-cart").onclick = () => {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }

  cartModal.classList.remove("hidden");
};

// Close cart
document.getElementById("close-cart").onclick = () => {
  cartModal.classList.add("hidden");
};

cartModal.onclick = (e) => {
  if (e.target === cartModal) {
    cartModal.classList.add("hidden");
  }
};

// WhatsApp checkout
document.getElementById("checkout").onclick = () => {
  if (Object.keys(cart).length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const table = tableSelect.value;

  let total = 0;
  let message = "🍽️ *NEW ORDER - SIYA'S CAFÉ*%0A";
  message += "🪑 *Table: " + table + "*%0A%0A";

  Object.entries(cart).forEach(([name, item]) => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    message += "• " + name + " × " + item.qty;
    message += " = ₹" + subtotal + "%0A";
  });

  message += "%0A*Total: ₹" + total + "*%0A";
  message += "%0AThank you! ❤️";

  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message;

  window.open(url, "_blank");
};

renderCategories();
renderMenu();
updateCart();
