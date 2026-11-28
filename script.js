
const whatsappNumber = "917972133833";

const foods = [
  // HOT BEVERAGES
  { id: 1, name: "Adrak Tea", category: "Hot Beverages", price: 20, emoji: "🍵" },
  { id: 2, name: "Lemon / Green / Black Tea", category: "Hot Beverages", price: 25, emoji: "🍵" },
  { id: 3, name: "Hot Coffee", category: "Hot Beverages", price: 30, emoji: "☕" },
  { id: 4, name: "Hot Choco Coffee", category: "Hot Beverages", price: 45, emoji: "☕" },

  // FRIES
  { id: 5, name: "Peri Peri Fries", category: "Fries", price: 90, emoji: "🍟" },
  { id: 6, name: "Classic Fries", category: "Fries", price: 70, emoji: "🍟" },
  { id: 7, name: "Cheesy Fries", category: "Fries", price: 109, emoji: "🍟" },

  // COLD COFFEE
  { id: 8, name: "Classic Cold Coffee", category: "Cold Coffee", price: 70, emoji: "🥤" },
  { id: 9, name: "Chocolate Cold Coffee", category: "Cold Coffee", price: 85, emoji: "🥤" },

  // MOJITA
  { id: 10, name: "Peach", category: "Mojita", price: 80, emoji: "🍹" },
  { id: 11, name: "Blueberry", category: "Mojita", price: 80, emoji: "🍹" },
  { id: 12, name: "Green Apple", category: "Mojita", price: 80, emoji: "🍹" },
  { id: 13, name: "Red Melon", category: "Mojita", price: 80, emoji: "🍹" },
  { id: 14, name: "Masala Mint", category: "Mojita", price: 80, emoji: "🍹" },
  { id: 15, name: "Virgin Mint", category: "Mojita", price: 80, emoji: "🍹" },

  // PIZZA
  { id: 16, name: "Cheese Pizza", category: "Pizza", price: 109, emoji: "🍕" },
  { id: 17, name: "Margherita", category: "Pizza", price: 119, emoji: "🍕" },
  { id: 18, name: "Cheese Tomato Onion", category: "Pizza", price: 139, emoji: "🍕" },
  { id: 19, name: "Corn Pizza", category: "Pizza", price: 149, emoji: "🍕" },
  { id: 20, name: "Tandoori Panner", category: "Pizza", price: 170, emoji: "🍕" },
  { id: 21, name: "Veggie Panner", category: "Pizza", price: 180, emoji: "🍕" },
  { id: 22, name: "Veg Loaded Pizza", category: "Pizza", price: 199, emoji: "🍕" },

  // DOUBLE DECKER BREAD PIZZA
  { id: 23, name: "Margherita DD", category: "Double Decker", price: 79, emoji: "🍞" },
  { id: 24, name: "Corn DD", category: "Double Decker", price: 99, emoji: "🍞" },
  { id: 25, name: "Veg Loaded DD", category: "Double Decker", price: 109, emoji: "🍞" },
  { id: 26, name: "Tandoori Panner DD", category: "Double Decker", price: 119, emoji: "🍞" },

  // PASTA
  { id: 27, name: "White Sauce", category: "Pasta", price: 100, emoji: "🍝" },
  { id: 28, name: "Tangy Tomato Pasta", category: "Pasta", price: 120, emoji: "🍝" },

  // MOMOS
  { id: 29, name: "Veg Momos", category: "Momos", price: 99, emoji: "🥟" },
  { id: 30, name: "Panner Momos", category: "Momos", price: 109, emoji: "🥟" },
  { id: 31, name: "Cheese Momos", category: "Momos", price: 139, emoji: "🥟" },

  // MAGGI
  { id: 32, name: "Classic Maggi", category: "Maggi", price: 50, emoji: "🍜" },
  { id: 33, name: "Veg Maggi", category: "Maggi", price: 60, emoji: "🍜" },
  { id: 34, name: "Cheese Maggi", category: "Maggi", price: 70, emoji: "🍜" },

  // SANDWICH
  { id: 35, name: "Veg Grill", category: "Sandwich", price: 89, emoji: "🥪" },
  { id: 36, name: "Veg Cheese Grill", category: "Sandwich", price: 99, emoji: "🥪" },
  { id: 37, name: "Corn Cheese", category: "Sandwich", price: 109, emoji: "🥪" },
  { id: 38, name: "Tandoori Panner", category: "Sandwich", price: 120, emoji: "🥪" },
  { id: 39, name: "Jumbo Sandwich", category: "Sandwich", price: 149, emoji: "🥪" },

  // BURGER
  { id: 40, name: "Veg Classic", category: "Burger", price: 70, emoji: "🍔" },
  { id: 41, name: "Veg Cheese Burger", category: "Burger", price: 100, emoji: "🍔" },
  { id: 42, name: "Veg Tandoori", category: "Burger", price: 120, emoji: "🍔" },
  { id: 43, name: "Panner Tandoori", category: "Burger", price: 140, emoji: "🍔" },

  // TOAST
  { id: 44, name: "Chilly Cheese Toast", category: "Toast", price: 100, emoji: "🍞" },

  // SHAKES
  { id: 45, name: "Strawberry Shake", category: "Shakes", price: 69, emoji: "🥤" },
  { id: 46, name: "Mango Shake", category: "Shakes", price: 69, emoji: "🥤" },
  { id: 47, name: "Pineapple Shake", category: "Shakes", price: 69, emoji: "🥤" },
  { id: 48, name: "Rose Shake", category: "Shakes", price: 79, emoji: "🥤" },
  { id: 49, name: "Chocolate Shake", category: "Shakes", price: 69, emoji: "🥤" },
  { id: 50, name: "Dark Chocolate", category: "Shakes", price: 89, emoji: "🥤" },
  { id: 51, name: "KitKat / Oreo", category: "Shakes", price: 89, emoji: "🥤" },
  { id: 52, name: "Brownie Shake", category: "Shakes", price: 119, emoji: "🥤" },
  { id: 53, name: "Nutella Shake", category: "Shakes", price: 129, emoji: "🥤" },
  { id: 54, name: "Blueberry Shake", category: "Shakes", price: 79, emoji: "🥤" },

  // CHOCOLICIOUS
  { id: 55, name: "Chocolate Shake", category: "Chocolicious", price: 70, emoji: "🥤" },
  { id: 56, name: "Dark Chocolate", category: "Chocolicious", price: 90, emoji: "🥤" },
  { id: 57, name: "Roserio Shake", category: "Chocolicious", price: 90, emoji: "🥤" },
  { id: 58, name: "KitKat / Oreo", category: "Chocolicious", price: 90, emoji: "🥤" },
  { id: 59, name: "Brownie Shake", category: "Chocolicious", price: 120, emoji: "🥤" },
  { id: 60, name: "Nutella Shake", category: "Chocolicious", price: 120, emoji: "🥤" }
];

let cart = [];
let selectedCategory = "All";

const categories = ["All", ...new Set(foods.map(f => f.category))];

function renderCategories() {
  document.getElementById("categories").innerHTML =
    categories.map(category => `
      <button class="category ${selectedCategory === category ? "active" : ""}"
        onclick="filterCategory('${category}')">
        ${category}
      </button>
    `).join("");
}

function filterCategory(category) {
  selectedCategory = category;
  renderCategories();
  renderMenu();
}

function renderMenu() {
  const filtered = selectedCategory === "All"
    ? foods
    : foods.filter(f => f.category === selectedCategory);

  document.getElementById("menu").innerHTML =
    filtered.map(food => `
      <div class="food-card">
        <div class="food-emoji">${food.emoji}</div>
        <div class="food-info">
          <span class="food-category">${food.category}</span>
          <h3>${food.name}</h3>
          <div class="food-bottom">
            <strong>₹${food.price}</strong>
            <button class="add-btn" onclick="addToCart(${food.id})">
              + Add
            </button>
          </div>
        </div>
      </div>
    `).join("");
}

function addToCart(id) {
  const food = foods.find(f => f.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...food, quantity: 1 });
  }

  renderCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.quantity += amount;
  cart = cart.filter(i => i.quantity > 0);

  renderCart();
}

function renderCart() {
  const cartDiv = document.getElementById("cart");

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartDiv.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>₹${item.price} each</p>
        </div>

        <div class="quantity">
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  document.getElementById("total").innerText = "₹" + total;
}

function orderWhatsApp() {
  if (cart.length === 0) {
    alert("Please add food items first!");
    return;
  }

  const table = document.getElementById("table").value;

  const items = cart.map(item =>
    `${item.name} x${item.quantity} = ₹${item.price * item.quantity}`
  ).join("\n");

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  const message =
    `🍽️ NEW ORDER - Siya's Cafe\n\n` +
    `Table: ${table}\n\n` +
    `${items}\n\n` +
    `Total: ₹${total}\n\n` +
    `Thank you!`;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

renderCategories();
renderMenu();
renderCart();
