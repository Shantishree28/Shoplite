const app = document.getElementById("app");
const cartCount = document.getElementById("cartCount");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  cartCount.textContent = cart.length;
}

function addToCart(product) {
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  render();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  render();
}

function render() {
  const route = getRoute();

  if (route === "/") renderHome();
  else if (route === "/products") renderProducts();
  else if (route === "/cart") renderCart();
}

window.addEventListener("routeChange", render);

window.addEventListener("load", () => {
  updateCartCount();
  render();
});