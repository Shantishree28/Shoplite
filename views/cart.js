function renderCart() {
  app.innerHTML = `
    <h2 class="title">🛒 Your Cart</h2>

    ${cart.length === 0 ? "<p class='empty'>Cart is empty</p>" : ""}

    <div class="grid">
      ${cart.map(item => `
        <div class="card">
          <img src="${item.image}" alt="${item.name}" />
          <div class="card-body">
            <h3>${item.name}</h3>
            <p class="price">₹${item.price}</p>
            <button onclick="removeFromCart(${item.id})">
              Remove
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}