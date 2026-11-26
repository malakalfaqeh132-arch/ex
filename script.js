const menuProducts = {
  1: { name: "لاتيه مزاج", price: 22 },
  2: { name: "آيس لاتيه", price: 24 },
  3: { name: "V60 اليوم", price: 19 },
  4: { name: "حبوب إثيوبيا", price: 58 }
};
const cart = {};
const drawer = document.getElementById("cartDrawer");
const shade = document.getElementById("shade");

function showCart() {
  drawer.classList.add("open");
  shade.classList.add("show");
  drawer.setAttribute("aria-hidden", "false");
}
function hideCart() {
  drawer.classList.remove("open");
  shade.classList.remove("show");
  drawer.setAttribute("aria-hidden", "true");
}
function addProduct(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  showCart();
}
function removeProduct(id) {
  delete cart[id];
  updateCart();
}
function updateCart() {
  const items = Object.entries(cart);
  const count = items.reduce((n, [, qty]) => n + qty, 0);
  const total = items.reduce((n, [id, qty]) => n + menuProducts[id].price * qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `${total.toLocaleString("ar-SA")} ر.س`;
  document.getElementById("checkout").disabled = count === 0;
  document.getElementById("cartItems").innerHTML = items.length ? items.map(([id, qty]) => {
    const item = menuProducts[id];
    return `<div class="cart-row"><div><b>${item.name}</b><small>${qty} × ${item.price} ر.س</small></div><button data-remove="${id}">حذف</button></div>`;
  }).join("") : '<p class="empty">سلتك تنتظر أول اختيار ☕</p>';
}

document.querySelectorAll(".add-btn").forEach(btn => btn.addEventListener("click", () => addProduct(btn.dataset.id)));
document.getElementById("cartOpen").addEventListener("click", showCart);
document.getElementById("cartClose").addEventListener("click", hideCart);
shade.addEventListener("click", hideCart);
document.getElementById("cartItems").addEventListener("click", e => {
  const remove = e.target.closest("[data-remove]");
  if (remove) removeProduct(remove.dataset.remove);
});

document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelector(".filter.active")?.classList.remove("active");
  btn.classList.add("active");
  const selected = btn.dataset.filter;
  document.querySelectorAll(".product").forEach(card => {
    card.hidden = selected !== "all" && card.dataset.category !== selected;
  });
}));

const searchBar = document.getElementById("searchBar");
document.getElementById("searchToggle").addEventListener("click", () => {
  searchBar.classList.add("open");
  document.getElementById("searchInput").focus();
});
document.getElementById("searchClose").addEventListener("click", () => searchBar.classList.remove("open"));
document.getElementById("searchInput").addEventListener("input", e => {
  const term = e.target.value.trim().toLowerCase();
  document.querySelectorAll(".product").forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(term);
  });
  document.querySelectorAll(".filter").forEach(btn => btn.classList.remove("active"));
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".nav").classList.toggle("show");
});
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".nav").classList.remove("show");
}));

document.getElementById("checkout").addEventListener("click", () => {
  alert("هذا نموذج تجريبي للمتجر. لإتمام الطلبات فعلياً، اربط السلة بواتساب أو نظام طلبات وبوابة دفع.");
});
