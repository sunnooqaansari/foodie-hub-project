const dishes = [
  {
    "id": 1,
    "name": "Classic Smash Burger",
    "category": "Burgers",
    "price": 12.99,
    "badge": "Bestseller",
    "desc": "Double beef patty, cheddar, lettuce and our signature sauce.",
    "img": "images/burger-classic.jpg"
  },
  {
    "id": 2,
    "name": "Crispy Chicken Burger",
    "category": "Burgers",
    "price": 11.5,
    "badge": "Crispy favourite",
    "desc": "Crunchy chicken fillet, fresh lettuce and creamy mayo.",
    "img": "images/burger-crispy-chicken.jpg"
  },
  {
    "id": 3,
    "name": "Mushroom Swiss Burger",
    "category": "Burgers",
    "price": 14.25,
    "badge": "Chef's pick",
    "desc": "Juicy beef, sautéed mushrooms and melted Swiss cheese.",
    "img": "images/burger-mushroom.jpg"
  },
  {
    "id": 4,
    "name": "Margherita Pizza",
    "category": "Pizza",
    "price": 13.5,
    "badge": "Italian classic",
    "desc": "Tomato, mozzarella and fresh basil on a golden crust.",
    "img": "images/pizza-margherita.jpg"
  },
  {
    "id": 5,
    "name": "Pepperoni Feast",
    "category": "Pizza",
    "price": 16.99,
    "badge": "Fan favourite",
    "desc": "Loaded pepperoni, bubbling mozzarella and rich tomato sauce.",
    "img": "images/pizza-pepperoni.jpg"
  },
  {
    "id": 6,
    "name": "Loaded Supreme Pizza",
    "category": "Pizza",
    "price": 18.5,
    "badge": "Fully loaded",
    "desc": "A generous mix of toppings, cheese and savoury sauce.",
    "img": "images/pizza-loaded.jpg"
  },
  {
    "id": 7,
    "name": "Creamy Alfredo Pasta",
    "category": "Pasta",
    "price": 14.75,
    "badge": "Comfort food",
    "desc": "Silky parmesan cream sauce with herbs and cracked pepper.",
    "img": "images/pasta-alfredo.jpg"
  },
  {
    "id": 8,
    "name": "Penne Arrabbiata",
    "category": "Pasta",
    "price": 12.5,
    "badge": "A little spicy",
    "desc": "Penne tossed in tomato, garlic and a lively chilli sauce.",
    "img": "images/pasta-arrabbiata.jpg"
  },
  {
    "id": 9,
    "name": "Classic Tomato Spaghetti",
    "category": "Pasta",
    "price": 13.25,
    "badge": "Fresh favourite",
    "desc": "Spaghetti in a rich tomato sauce finished with basil.",
    "img": "images/pasta-spaghetti.jpg"
  },
  {
    "id": 10,
    "name": "Crispy Golden Fries",
    "category": "Sides",
    "price": 4.99,
    "badge": "Perfect side",
    "desc": "Hot, crunchy fries served with our house dipping sauce.",
    "img": "images/side-fries.jpg"
  },
  {
    "id": 11,
    "name": "Loaded Nachos",
    "category": "Sides",
    "price": 8.5,
    "badge": "Share it",
    "desc": "Crispy nachos with melted cheese, salsa and jalapeños.",
    "img": "images/side-nachos.jpg"
  },
  {
    "id": 12,
    "name": "Spicy Chicken Wings",
    "category": "Sides",
    "price": 9.75,
    "badge": "Saucy & spicy",
    "desc": "Glazed chicken wings with a punchy, savoury finish.",
    "img": "images/side-wings.jpg"
  },
  {
    "id": 13,
    "name": "Chocolate Lava Cake",
    "category": "Desserts",
    "price": 7.25,
    "badge": "Sweet treat",
    "desc": "Warm chocolate cake with a rich, gooey centre.",
    "img": "images/dessert-lava-cake.jpg"
  },
  {
    "id": 14,
    "name": "Strawberry Cheesecake",
    "category": "Desserts",
    "price": 7.75,
    "badge": "Popular",
    "desc": "Creamy cheesecake finished with sweet strawberry topping.",
    "img": "images/dessert-cheesecake.jpg"
  },
  {
    "id": 15,
    "name": "Classic Tiramisu",
    "category": "Desserts",
    "price": 8.25,
    "badge": "Italian delight",
    "desc": "Soft coffee-soaked layers with a dusting of cocoa.",
    "img": "images/dessert-tiramisu.jpg"
  },
  {
    "id": 16,
    "name": "Fresh Lemonade",
    "category": "Drinks",
    "price": 3.99,
    "badge": "Refreshing",
    "desc": "Fresh lemon, ice and a little sparkle.",
    "img": "images/drink-lemonade.jpg"
  },
  {
    "id": 17,
    "name": "Iced Caramel Coffee",
    "category": "Drinks",
    "price": 4.75,
    "badge": "Chilled favourite",
    "desc": "Smooth coffee and milk swirled with caramel over ice.",
    "img": "images/drink-caramel-iced-coffee.jpg"
  },
  {
    "id": 18,
    "name": "Berry Smoothie",
    "category": "Drinks",
    "price": 5.25,
    "badge": "Fruity blend",
    "desc": "A cool, creamy blend of berries and fresh fruit.",
    "img": "images/drink-berry-smoothie.jpg"
  }
];

const cart = {};
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
const grid = document.getElementById("foodGrid");

function renderMenu(category = "All") {
  grid.innerHTML = "";
  const items = category === "All" ? dishes : dishes.filter(d => d.category === category);
  document.getElementById("menuCount").textContent = `${items.length} delicious ${category === "All" ? "choices" : category.toLowerCase()+" choices"}`;
  items.forEach(d => {
    const col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4";
    col.innerHTML = `
      <article class="food-card">
        <div class="food-img-wrap">
          <img class="food-img" src="${d.img}" alt="${d.name}" loading="lazy" width="900" height="600">
          <span class="food-badge">${d.badge}</span>
        </div>
        <div class="food-body">
          <h3 class="food-title">${d.name}</h3>
          <p class="food-desc">${d.desc}</p>
          <div class="food-bottom">
            <span class="food-price">${money(d.price)}</span>
            <button class="add-btn" type="button" aria-label="Add ${d.name} to cart" onclick="addToCart(${d.id})"><i class="bi bi-plus-lg"></i></button>
          </div>
        </div>
      </article>`;
    grid.appendChild(col);
  });
}
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  const dish = dishes.find(x => x.id === id);
  showToast(`${dish.name} added to your cart!`);
}
function changeQty(id,delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((sum,[,qty]) => sum + qty,0);
  document.getElementById("navCartCount").textContent = count;
  document.getElementById("cartLabel").textContent = `${count} ${count === 1 ? "item" : "items"}`;
  const box = document.getElementById("cartItems");
  if (!entries.length) {
    box.innerHTML = '<div class="text-center text-secondary py-5"><i class="bi bi-bag fs-1 d-block mb-2"></i>Your cart is waiting for something yummy!</div>';
  } else {
    box.innerHTML = entries.map(([id,qty]) => {
      const d = dishes.find(x => x.id === Number(id));
      return `<div class="cart-line"><div><strong>${d.name}</strong><div class="small text-secondary">${money(d.price)} each</div></div><div class="text-end"><div class="fw-bold">${money(d.price*qty)}</div><div class="qty-controls mt-1"><button type="button" aria-label="Decrease quantity" onclick="changeQty(${id},-1)">−</button><span>${qty}</span><button type="button" aria-label="Increase quantity" onclick="changeQty(${id},1)">+</button></div></div></div>`;
    }).join("");
  }
  document.getElementById("cartTotal").textContent = money(entries.reduce((sum,[id,qty]) => sum + dishes.find(x => x.id === Number(id)).price * qty,0));
}
function showToast(msg) {
  const el = document.getElementById("toastNote");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.style.display = "none",3000);
}
document.getElementById("categoryButtons").addEventListener("click",e => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;
  document.querySelectorAll(".category-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderMenu(btn.dataset.category);
});
document.getElementById("clearCart").addEventListener("click",() => {
  Object.keys(cart).forEach(k => delete cart[k]);
  renderCart();
});
document.getElementById("orderForm").addEventListener("submit",e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!Object.keys(cart).length) {
    showToast("Please add at least one dish to your cart.");
    document.getElementById("menu").scrollIntoView({behavior:"smooth"});
    return;
  }
  if (!form.checkValidity()) {
    form.classList.add("was-validated");
    form.querySelector(":invalid")?.focus();
    return;
  }
  const orderId = "FH" + Math.floor(10000 + Math.random()*90000);
  const total = document.getElementById("cartTotal").textContent;
  alert(`Thank you, ${document.getElementById("customerName").value}!\\nYour demo order ${orderId} has been prepared.\\nOrder total: ${total}\\n\\nThis is a portfolio demo; no real order was sent.`);
  form.reset();
  form.classList.remove("was-validated");
  Object.keys(cart).forEach(k => delete cart[k]);
  renderCart();
});
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
renderCart();
